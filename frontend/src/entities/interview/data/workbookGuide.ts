export interface GlossaryItem {
  term: string;
  meaning: string;
  gujarati: string;
}

export interface StudyRoutineBlock {
  minutes: number;
  label: string;
  tip: string;
}

export interface RevisionPlanBlock {
  days: string;
  focus: string;
  roadmapIds: string[];
}

export const WORKBOOK_STUDY_RULES: string[] = [
  "Learn one small topic at a time. Type the code yourself instead of copying it.",
  "After each example, change one input and predict the output before running it.",
  "Build small projects. Reading alone does not create development skill.",
  "Keep a notebook of errors: what happened, why it happened, and how you fixed it.",
  "Explain every concept aloud in simple English — as if teaching a friend from zero.",
];

export const DAILY_TWO_HOUR_ROUTINE: StudyRoutineBlock[] = [
  { minutes: 20, label: "Revision", tip: "Quickly revise yesterday's cards and mistakes." },
  { minutes: 35, label: "New Concept", tip: "Read Simple + Gujarati + Visual + How It Works." },
  { minutes: 45, label: "Coding Practice", tip: "Type practical examples & small exercises yourself." },
  { minutes: 15, label: "Interview Practice", tip: "Speak the Interview Answer & follow-ups aloud." },
  { minutes: 5, label: "Notes", tip: "Write down 1 mistake you learned or 1 key takeaway." },
];

export const FOUR_STEP_ANSWER_FRAMEWORK = [
  { step: 1, title: "Define", desc: "Start with one clear, simple sentence explaining what it is." },
  { step: 2, title: "Explain Why", desc: "Say what problem it solves or why developers use it." },
  { step: 3, title: "Give an Example", desc: "Share a tiny real-life or code example." },
  { step: 4, title: "Mention Trade-off", desc: "Note one limitation, rule, or when NOT to use it." },
];

export const SELF_INTRO_TEMPLATE = `Good morning. My name is [Your Name].
I am a Full Stack / MERN Stack Developer.
I work with JavaScript, React, Node.js and Express,
and databases such as MongoDB and MySQL.
I have worked on [your project or key responsibility].
I enjoy learning, solving problems and building useful web applications.
I am looking for a role where I can contribute and continue to grow.`;

export const THIRTY_DAY_REVISION_PLAN: RevisionPlanBlock[] = [
  { days: "Days 1–4", focus: "Web Basics, HTML & CSS", roadmapIds: ["web-fundamentals", "html", "css"] },
  { days: "Days 5–11", focus: "JavaScript & TypeScript Essentials", roadmapIds: ["javascript", "typescript"] },
  { days: "Days 12–16", focus: "React.js & UI Patterns", roadmapIds: ["react"] },
  { days: "Days 17–20", focus: "Node.js & Express REST APIs", roadmapIds: ["nodejs", "expressjs"] },
  { days: "Days 21–24", focus: "MongoDB & MySQL Queries", roadmapIds: ["mongodb", "mysql-sql"] },
  { days: "Days 25–27", focus: "Auth/Security, Git, Testing & Deployment", roadmapIds: ["git-deployment", "fullstack-mern"] },
  { days: "Days 28–30", focus: "DSA, End-to-End Feature & Mock Interviews", roadmapIds: ["dsa-coding", "hr-interview"] },
];

export const FINAL_READINESS_CHECKLIST: string[] = [
  "Can I explain the complete web request flow from URL to screen?",
  "Can I write core JavaScript (map, filter, reduce, async/await) without copying?",
  "Can I build React forms with loading, success, empty, and error states?",
  "Can I build Express CRUD APIs with validation and proper status codes?",
  "Can I write MongoDB CRUD & aggregation pipelines (and explain embed vs reference)?",
  "Can I write SQL joins, GROUP BY/HAVING, subqueries, and transactions?",
  "Can I explain authentication vs authorization, hashing, and JWT/cookie security?",
  "Can I use Git branches, resolve merge conflicts, debug errors, and deploy safely?",
  "Can I clearly explain every line of my own portfolio projects?",
];

export const WORKBOOK_GLOSSARY: GlossaryItem[] = [
  { term: "API", meaning: "A defined way for two software systems to communicate.", gujarati: "બે અલગ software ને એકબીજા સાથે વાત કરવાની રીત." },
  { term: "Backend", meaning: "Server-side rules, security checks, processing, and database access.", gujarati: "Server પર ચાલતા નિયમો, security અને database નું કામ." },
  { term: "Component", meaning: "A reusable building block of user interface (like a Button or Card).", gujarati: "UI નો ફરી વાપરી શકાય તેવો નાનો ભાગ (જેમ કે Button)." },
  { term: "CRUD", meaning: "Create, Read, Update, and Delete — the four basic data actions.", gujarati: "ડેટા બનાવવો (Create), વાંચવો (Read), બદલવો (Update), કાઢવો (Delete)." },
  { term: "Database", meaning: "An organized place to store and retrieve data permanently.", gujarati: "ડેટાને સુરક્ષિત અને વ્યવસ્થિત સાચવવાની જગ્યા." },
  { term: "DOM", meaning: "Browser's live object tree representing an HTML document.", gujarati: "HTML page નું Browser ની અંદર બનતું object tree." },
  { term: "Endpoint", meaning: "A specific API URL combined with an HTTP method (e.g., GET /api/users).", gujarati: "API નું ચોક્કસ address અને method (જેમ કે GET /api/users)." },
  { term: "Index", meaning: "A database lookup structure that speeds up searching (like a book index).", gujarati: "પુસ્તકની અનુક્રમણિકા જેવું structure જે search ઝડપી બનાવે." },
  { term: "Middleware", meaning: "A function that runs in the middle of the request/response pipeline.", gujarati: "Request અને response વચ્ચે ચાલતું check/helper function." },
  { term: "ODM / ORM", meaning: "A tool connecting app code objects with database tables/documents (e.g., Mongoose).", gujarati: "Code અને database વચ્ચે સેતુ બનતું tool (જેમ કે Mongoose)." },
  { term: "Promise", meaning: "A JavaScript object representing a future success or failure result.", gujarati: "ભવિષ્યમાં મળનારા result (સફળ કે નિષ્ફળ) નું વચન." },
  { term: "REST", meaning: "A common architectural style for clean, resource-based HTTP APIs.", gujarati: "HTTP methods અને clean URLs વાપરતી API design style." },
  { term: "Schema", meaning: "Rules describing the shape, types, and limits of data.", gujarati: "ડેટા કેવો હોવો જોઈએ તેના નિયમો અને structure." },
  { term: "SQL", meaning: "Standard language used to query and manage relational table databases.", gujarati: "Table-based (relational) database માટેની ભાષા." },
  { term: "State", meaning: "Memory/data inside a component that updates what the UI displays.", gujarati: "Component નો પોતાનો data જે બદલાતાં screen update થાય." },
  { term: "Validation", meaning: "Checking whether user input follows expected rules before saving.", gujarati: "Save કરતા પહેલા user નો data સાચો છે કે નહીં તે ચકાસવું." },
];

export const OFFICIAL_DOCS_LINKS = [
  { name: "MDN Web Docs", url: "https://developer.mozilla.org/", topic: "HTML, CSS, JS, Web APIs" },
  { name: "React Docs", url: "https://react.dev/", topic: "Hooks, Components, Patterns" },
  { name: "TypeScript Docs", url: "https://www.typescriptlang.org/docs/", topic: "Types, Generics, Utility Types" },
  { name: "Node.js Docs", url: "https://nodejs.org/docs/", topic: "Runtime, fs, Streams, Events" },
  { name: "Express Docs", url: "https://expressjs.com/", topic: "Routing, Middleware, APIs" },
  { name: "MongoDB Manual", url: "https://www.mongodb.com/docs/manual/", topic: "CRUD, Aggregation, Indexes" },
  { name: "Mongoose Docs", url: "https://mongoosejs.com/docs/", topic: "Schemas, Models, Populate" },
  { name: "MySQL Docs", url: "https://dev.mysql.com/doc/", topic: "SQL, Joins, Transactions" },
  { name: "Git Docs", url: "https://git-scm.com/doc", topic: "Commits, Branches, Merging" },
  { name: "Postman Learning", url: "https://learning.postman.com/", topic: "API Testing & Collections" },
];
