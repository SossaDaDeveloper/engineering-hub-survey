const express = require('express'), fs = require('fs'), path = require('path');
const app = express(), FILE = path.join(__dirname, 'data', 'responses.json');
const PASS = process.env.ADMIN_PASSWORD || 'change-me', PORT = process.env.PORT || 3000;
let pool = null;
if (process.env.DATABASE_URL) { // hosted: store in Postgres so data survives restarts
  const { Pool } = require('pg');
  pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  pool.query('create table if not exists responses (id text primary key, at timestamptz default now(), a jsonb not null)')
    .catch(e => console.error('Database setup failed:', e.message));
} else fs.mkdirSync(path.dirname(FILE), { recursive: true }); // local: store in a JSON file
const load = () => { try { return JSON.parse(fs.readFileSync(FILE)); } catch { return []; } };
const save = d => { fs.writeFileSync(FILE + '.tmp', JSON.stringify(d)); fs.renameSync(FILE + '.tmp', FILE); };
app.set('trust proxy', 1); app.disable('x-powered-by');
app.use(express.json({ limit: '50kb' }), express.static(path.join(__dirname, 'public')));
const hits = {};
app.post('/api/responses', async (req, res) => {
  const now = Date.now(), ip = req.ip, b = req.body || {};
  hits[ip] = (hits[ip] || []).filter(t => now - t < 36e5);
  if (hits[ip].length >= 5) return res.status(429).json({ error: 'Too many submissions' });
  if (b.website) return res.json({ ok: 1 }); // honeypot: bots fill this hidden field
  delete b.website; hits[ip].push(now);
  try {
    const id = now.toString(36);
    if (pool) await pool.query('insert into responses (id, a) values ($1, $2)', [id, b]);
    else { const d = load(); d.push({ id, at: new Date().toISOString(), a: b }); save(d); }
    res.json({ ok: 1 });
  } catch (e) { console.error(e.message); res.status(500).json({ error: 'Could not save' }); }
});
app.get('/api/responses', async (req, res) => {
  if (req.get('x-admin') !== PASS) return res.status(401).json({ error: 'Unauthorized' });
  try { res.json(pool ? (await pool.query('select id, at, a from responses order by at')).rows : load()); }
  catch (e) { console.error(e.message); res.status(500).json({ error: 'Could not load' }); }
});
app.listen(PORT, () => {
  console.log('Survey: http://localhost:' + PORT + '   Results: http://localhost:' + PORT + '/admin.html');
  console.log(pool ? 'Storing responses in Postgres.' : 'Storing responses in data/responses.json (local only).');
  if (PASS === 'change-me') console.log('Set ADMIN_PASSWORD before sharing the link.');
});
