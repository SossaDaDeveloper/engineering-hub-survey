# Engineering Hub Survey

1. Install Node.js (v18 or newer), then in this folder run `npm install`.
2. Set a password and start it:
   - PowerShell: `$env:ADMIN_PASSWORD="your-password"; npm start`
   - Mac/Linux: `ADMIN_PASSWORD=your-password npm start`
3. Survey: http://localhost:3000   Results: http://localhost:3000/admin.html

Edit `public/questions.js` to change questions; the form and dashboard update together.

Hosting: responses are saved in `data/responses.json`, so use a host with a persistent disk (a small VPS, or a Render or Railway disk). Free hosts that reset files on restart will lose data. Press "Backup JSON" on the results page regularly.
