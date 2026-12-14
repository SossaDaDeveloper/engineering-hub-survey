// Edit questions here. The form and the results dashboard both read this file.
// types: text, email, long, select, radio, check (max = limit), scale (1-5), grid (rows x opts).
// req: 1 = required. show: 1 = list answers on dashboard. when: conditionally show a question.
const SURVEY = [
  {
    title: "About you",
    qs: [
      { id: "name", t: "What is your name?", type: "text", req: 1 },
      { id: "school", t: "Which school do you attend?", type: "text", req: 1 },
      { id: "dept", t: "Department", type: "text", req: 1 },
      {
        id: "level",
        t: "Level",
        type: "select",
        req: 1,
        opts: ["100", "200", "300", "400", "500", "Postgraduate or other"],
      },
      {
        id: "builds",
        t: "Do you build electronics or hardware projects?",
        type: "radio",
        req: 1,
        opts: ["Never", "I want to start", "Sometimes", "Regularly"],
      },
    ],
  },
  {
    title: "Your problems today",
    qs: [
      {
        id: "where",
        t: "Where do you usually work on assignments or projects outside lectures?",
        type: "check",
        req: 1,
        opts: [
          "Hostel",
          "Library",
          "Classroom",
          "Friend's place",
          "Off campus",
          "Nowhere consistent",
          "Other",
        ],
      },
      {
        id: "problems",
        t: "What are your biggest problems there?",
        type: "check",
        req: 1,
        opts: [
          "No stable power",
          "Poor or no internet",
          "Noise",
          "No space",
          "No tools or equipment",
          "Far from where I need to be",
          "Not safe for my devices",
          "Other",
        ],
      },
      {
        id: "hours",
        t: "On a normal day, how many hours of reliable power and internet can you get while working?",
        type: "grid",
        req: 1,
        rows: ["Power", "Internet"],
        opts: [
          "Less than 1 hour",
          "1 to 2 hours",
          "3 to 4 hours",
          "5 hours or more",
        ],
      },
      {
        id: "access",
        t: "Which of these have you struggled to access?",
        type: "check",
        req: 1,
        opts: [
          "Printing",
          "Phone or laptop charging",
          "Soldering and electronics tools",
          "3D-printed parts",
          "A place to build or test a project",
          "Components and parts",
          "Someone to teach or guide me",
          "None of these",
        ],
      },
      {
        id: "story",
        t: "Tell us about the last time you lacked tools or a good place to work. What happened?",
        type: "long",
        show: 1,
      },
      {
        id: "cope",
        t: "How do you solve it now?",
        type: "check",
        opts: [
          "Travel off campus",
          "Pay someone",
          "Borrow tools",
          "Use a classroom or hostel",
          "Skip it or give up",
          "Other",
        ],
      },
      {
        id: "travel",
        t: "If you travel or pay for printing, parts or tools: how far do you go, and what does it cost per month? Include your local currency.",
        type: "text",
        show: 1,
      },
      {
        id: "spend",
        t: "Roughly how much do you spend per month on printing, charging and project materials? Include your local currency.",
        type: "text",
        req: 1,
        show: 1,
      },
    ],
  },
  {
    title: "What you would gain",
    qs: [
      {
        id: "gain",
        t:
          "Imagine a shared engineering workspace with reliable power and internet, practical tools, all the parts and components you need, 3D printing, printing, and project guidance. " +
          "You could print designs nearby, build and test at a proper bench, find parts in one place, learn by doing, finish your projects, and show what you've made. " +
          "What would change for you?",
        type: "check",
        req: 1,
        max: 3,
        opts: [
          "Finish projects faster",
          "Learn practical skills",
          "Build a portfolio for jobs or internships",
          "Make and sell products",
          "Meet teammates",
          "Save time or money",
          "Other",
        ],
      },
      {
        id: "services",
        t: "Which services matter most to you?",
        type: "check",
        req: 1,
        max: 3,
        opts: [
          "Workspace with steady power",
          "Reliable internet",
          "Printing",
          "Charging",
          "Electronics bench",
          "3D printing",
          "Workshops and training",
          "Project mentoring",
          "Parts and components shop",
          "Repairs",
        ],
      },
    ],
  },
  {
    title: "Likelihood and price",
    qs: [
      {
        id: "likely",
        t: "How likely would you be to use it every week?",
        type: "scale",
        req: 1,
      },
      {
        id: "price",
        t: "What would you pay per month for membership? Enter the amount in your local currency.",
        type: "text",
        req: 1,
        show: 1,
      },
      {
        id: "when",
        t: "When would you use it most?",
        type: "check",
        opts: ["Weekday daytime", "Weekday evenings", "Weekends", "Holidays"],
      },
      {
        id: "distance",
        t: "How far would you be willing to go to get there?",
        type: "radio",
        opts: [
          "Inside campus only",
          "At the school gate",
          "Within a 10-minute walk",
          "Farther if it is worth it",
        ],
      },
    ],
  },
  {
    title: "Commitment",
    qs: [
      {
        id: "founding",
        t: "Would you join as a founding member, with a small deposit and a discount?",
        type: "radio",
        req: 1,
        opts: ["Yes", "Maybe", "No"],
      },
      {
        id: "blocker",
        t: "What would stop you from using it?",
        type: "long",
        show: 1,
      },
      {
        id: "updates",
        t: "Would you like to hear from us as we make progress?",
        type: "radio",
        req: 1,
        opts: ["Yes", "No"],
      },
      {
        id: "email",
        t: "Email address",
        type: "email",
        req: 1,
        when: { id: "updates", value: "Yes" },
      },
    ],
  },
];
