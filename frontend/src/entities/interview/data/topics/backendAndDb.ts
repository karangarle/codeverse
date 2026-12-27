import type { StructuredInterviewQuestion } from "../../model/types";

export const backendAndDbQuestions: StructuredInterviewQuestion[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 7. Node.js – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-node-intro-1",
    roadmapId: "nodejs",
    category: "Node.js",
    subtopic: "What is Node.js?",
    question: "What is Node.js, NPM vs NPX, and CommonJS vs ES Modules?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**Node.js** is a runtime built on Chrome's V8 engine that runs JavaScript outside the browser (on servers). **NPM** installs and manages packages; **NPX** executes packages directly without permanently installing them globally. **CommonJS** uses `require()`/`module.exports`, while **ES Modules (ESM)** use standard `import`/`export`.",
    gujaratiExplanation:
      "**Node.js** JavaScript ને browser ની બહાર server પર ચલાવવા માટેનું runtime છે. **NPM** packages install કરે છે અને **NPX** packages install કર્યા વગર સીધા run કરે છે. CommonJS `require()` વાપરે છે અને ES Modules `import`/`export` વાપરે છે.",
    realLifeExample:
      "NPM is like buying a drill and keeping it in your toolbox. NPX is like renting a specialized tool for one quick job and returning it immediately.",
    interviewAnswer:
      "Node.js combines V8 and libuv to run event-driven, non-blocking JavaScript on the server. NPM manages project dependencies via `package.json`, while NPX runs CLI binaries from local `node_modules` or downloads them temporarily. ESM (`\"type\": \"module\"`) supports static analysis, tree-shaking, and top-level `await`, unlike synchronous CommonJS `require()`.",
    followUpQuestions: [
      "What is the difference between `dependencies` and `devDependencies`?",
      "What is the role of `package-lock.json`?",
      "Why is Node.js great for I/O-bound apps but weaker for heavy CPU tasks?",
    ],
    practicalExample:
      "CommonJS vs ES Modules:\n```javascript\n// CommonJS\nconst express = require(\"express\");\nmodule.exports = { app };\n\n// ES Modules (\"type\": \"module\" in package.json)\nimport express from \"express\";\nexport { app };\n```",
    quiz: {
      question: "Which tool executes a CLI package without permanently installing it globally?",
      options: ["npm install", "npx", "node -v"],
      correctIndex: 1,
      explanation: "`npx` executes local or remote package binaries directly without global clutter.",
    },
    answer:
      "Node.js runs JS on the server via V8 + libuv. NPM installs dependencies; NPX executes packages. CommonJS uses `require`/`module.exports`; ESM uses `import`/`export`.",
  },
  {
    _id: "cv-node-arch-2",
    roadmapId: "nodejs",
    category: "Node.js",
    subtopic: "Node.js Architecture",
    question: "How does Node.js work internally? Explain its Architecture and Event Loop.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Node.js runs your JS on a **single main thread** while delegating slow I/O (files, DB, network, crypto) to **libuv** (OS kernel async APIs or a default 4-thread pool). The **Event Loop** runs in phases — Timers → Pending → Poll → Check → Close — executing callbacks and draining microtasks (`process.nextTick` & Promises) between phases.",
    gujaratiExplanation:
      "Node.js એક જ main thread પર ચાલે છે, પણ ફાઈલ/નેટવર્ક જેવા ધીમા કામ **libuv** (OS kernel અથવા thread pool) ને સોંપે છે. કામ પૂરું થતાં **Event Loop** તેના phases (Timers, Poll, Check, Close) મુજબ callbacks ચલાવે છે.",
    realLifeExample:
      "Think of a single sharp waiter (JS thread) serving 100 tables: instead of standing beside the stove waiting for food, the waiter hands tickets to the kitchen (libuv/OS) and keeps taking new orders.",
    interviewAnswer:
      "Node.js achieves high concurrency using V8 for JS execution and libuv for asynchronous I/O. Network I/O uses OS non-blocking primitives (epoll/kqueue/IOCP), while filesystem, DNS lookup, and crypto use libuv's worker thread pool. The Event Loop cycles through Timers, Pending Callbacks, Poll, Check (`setImmediate`), and Close phases, prioritizing `process.nextTick` and Promise microtasks between phases.",
    followUpQuestions: [
      "What is the difference between `process.nextTick()` and `setImmediate()`?",
      "Which operations use libuv's thread pool (`UV_THREADPOOL_SIZE`)?",
      "What happens if you block the main thread with a huge synchronous loop?",
    ],
    practicalExample:
      "Never block the Event Loop with sync I/O in request handlers:\n```javascript\n// BAD: blocks all users while reading\nconst data = fs.readFileSync(\"big.json\");\n\n// GOOD: non-blocking async I/O\nconst data = await fs.promises.readFile(\"big.json\", \"utf8\");\n```",
    quiz: {
      question: "Which C library powers Node.js's Event Loop, async I/O, and thread pool?",
      options: ["jQuery", "libuv", "Bootstrap"],
      correctIndex: 1,
      explanation: "libuv provides Node.js's event loop, non-blocking network I/O, and worker thread pool.",
    },
    answer:
      "Single JS thread (V8) + libuv async I/O & thread pool. Event Loop cycles through Timers, Pending, Poll, Check, and Close phases while draining `nextTick` and Promise microtasks.",
  },
  {
    _id: "cv-node-fs-streams-2",
    roadmapId: "nodejs",
    category: "Node.js",
    subtopic: "Streams",
    question: "Explain File System (`fs`), Streams, Error Handling, and Environment Variables.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "The `fs` module reads/writes files. **Streams** process large data *chunk by chunk* (Readable, Writable, Duplex, Transform) instead of loading everything into RAM at once. **Environment Variables** (`.env` via `process.env`) keep secrets and environment configs out of source code.",
    gujaratiExplanation:
      "`fs` module ફાઈલો વાંચવા-લખવા માટે વપરાય છે. **Streams** મોટી ફાઈલોને એકસાથે RAM માં લોડ કરવાને બદલે નાના ટુકડાઓમાં (chunks) process કરે છે. **`.env`** ફાઈલ secrets અને config ને code થી અલગ રાખે છે.",
    realLifeExample:
      "Watching a YouTube video uses **streaming** — you start watching the first chunk right away instead of downloading the entire 2GB file before pressing Play.",
    interviewAnswer:
      "I use `fs.promises` for small files and `stream.pipeline()` for large files (uploads, exports, video) to keep memory usage constant and handle errors properly. All secrets/URLs live in environment variables (never committed to Git). For errors, I use centralized try/catch handling plus global `unhandledRejection` / `uncaughtException` handlers to log and exit gracefully.",
    followUpQuestions: [
      "What are the 4 types of Streams in Node.js?",
      "Why is `pipeline()` safer than `.pipe()`?",
      "What is a Buffer in Node.js?",
    ],
    practicalExample:
      "Streaming a large file safely with `pipeline`:\n```javascript\nimport fs from \"node:fs\";\nimport zlib from \"node:zlib\";\nimport { pipeline } from \"node:stream/promises\";\n\nawait pipeline(\n  fs.createReadStream(\"report.csv\"),\n  zlib.createGzip(),\n  fs.createWriteStream(\"report.csv.gz\")\n);\n```",
    quiz: {
      question: "Why should you use Streams instead of `fs.readFile` for a 5GB video file?",
      options: [
        "Streams avoid loading the entire file into RAM at once",
        "`fs.readFile` only supports `.txt` files",
        "Streams convert video to CSS",
      ],
      correctIndex: 0,
      explanation: "Streams process data in small chunks, preventing out-of-memory crashes.",
    },
    answer:
      "Use `fs.promises` for small files and Streams (`pipeline`) for large chunked data. Store config/secrets in `.env` (`process.env`) and handle async/process errors cleanly.",
  },
  {
    _id: "cv-node-scaling-3",
    roadmapId: "nodejs",
    category: "Node.js",
    subtopic: "Error Handling",
    question: "How do you handle CPU-intensive tasks, backpressure, and graceful shutdown in production Node.js?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "CPU-heavy tasks (image resizing, PDF generation, heavy parsing) block the Event Loop — offload them to **Worker Threads**, a separate microservice, or a **job queue (BullMQ/Redis)**. **Backpressure** occurs when a Readable stream produces faster than a Writable stream consumes — pause/resume or use `pipeline()`. **Graceful shutdown** stops accepting new requests and finishes in-flight work before closing DB connections on `SIGTERM`.",
    gujaratiExplanation:
      "ભારે CPU કામ (જેમ કે image resize) main thread ને block કરે છે — તેને **Worker Threads** કે **Queue (BullMQ)** માં મોકલો. **Graceful shutdown** એટલે server બંધ થાય ત્યારે ચાલુ requests પૂરી કરીને DB connection સુરક્ષિત રીતે બંધ કરવું.",
    realLifeExample:
      "When a restaurant closes at 11 PM, it locks the front door (stops new orders), lets current diners finish their meals (in-flight requests), cleans the kitchen (closes DB), and then turns off the lights.",
    interviewAnswer:
      "For scaling Node.js across CPU cores I use the `cluster` module or container replicas behind a load balancer. CPU-bound jobs go to `worker_threads` or async background queues. Stream backpressure is handled automatically with `stream.pipeline()`. On `SIGTERM`/`SIGINT`, I close the HTTP server, drain active requests with a timeout, close MongoDB/Redis connections, and exit with status 0.",
    followUpQuestions: [
      "What is the difference between `cluster`, `worker_threads`, and `child_process`?",
      "How do you detect and fix a memory leak in Node.js?",
      "Why should PM2 or Kubernetes restart the process after an `uncaughtException`?",
    ],
    practicalExample:
      "Graceful shutdown on `SIGTERM`:\n```javascript\nprocess.on(\"SIGTERM\", () => {\n  server.close(async () => {\n    await mongoose.connection.close();\n    process.exit(0);\n  });\n});\n```",
    quiz: {
      question: "What is the best built-in Node.js tool for running CPU-intensive JavaScript in parallel?",
      options: ["setTimeout", "worker_threads", "localStorage"],
      correctIndex: 1,
      explanation: "`worker_threads` executes JavaScript on separate OS threads without blocking the main event loop.",
    },
    answer:
      "Offload CPU-heavy work to `worker_threads` or queues, scale across cores via containers/`cluster`, handle stream backpressure via `pipeline()`, and gracefully drain connections on `SIGTERM`.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 8. Express.js – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-express-server-1",
    roadmapId: "expressjs",
    category: "Express.js",
    subtopic: "Creating a Server",
    question: "What is Express.js and how do you create a server with Routing and Request/Response?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**Express.js** is a minimal, fast web framework for Node.js that simplifies creating servers, handling routes (`GET`, `POST`, `PUT`, `DELETE`), parsing JSON bodies, and sending HTTP responses. `req` holds incoming data (`params`, `query`, `body`, `headers`); `res` sends back status codes and JSON/HTML.",
    gujaratiExplanation:
      "**Express.js** એ Node.js માટેનું સરળ framework છે જે server બનાવવાનું, routing (`GET`/`POST`) કરવાનું અને REST APIs બનાવવાનું કામ ઝડપી બનાવે છે. `req` માં incoming data હોય છે અને `res` થી response મોકલાય છે.",
    realLifeExample:
      "Raw Node `http` is building a desk from raw logs; Express.js is an organized workshop with ready-made joints for routing, JSON parsing, and middleware.",
    interviewAnswer:
      "Express wraps Node's `http` module with clean routing (`express.Router()`), middleware chaining, and `req`/`res` helpers. Use `req.params` for resource IDs (`/users/:id`), `req.query` for filters/pagination (`?page=2`), and `req.body` (via `express.json()`) for payloads.",
    followUpQuestions: [
      "What is the difference between `req.params`, `req.query`, and `req.body`?",
      "Why do we use `express.Router()`?",
      "What is the difference between `res.send()` and `res.json()`?",
    ],
    practicalExample:
      "Minimal Express server:\n```javascript\nimport express from \"express\";\nconst app = express();\napp.use(express.json());\n\napp.get(\"/api/health\", (req, res) => {\n  res.status(200).json({ status: \"ok\" });\n});\napp.listen(5000, () => console.log(\"Running on :5000\"));\n```",
    quiz: {
      question: "Where are URL values after `?` (like `/search?topic=react`) stored in Express?",
      options: ["req.params", "req.query", "req.body"],
      correctIndex: 1,
      explanation: "`req.query` parses query string key-value pairs after `?`.",
    },
    answer:
      "Express simplifies Node HTTP servers with routing (`express.Router()`), JSON parsing (`express.json()`), and `req` (`params`, `query`, `body`) / `res` helpers.",
  },
  {
    _id: "cv-express-middleware-2",
    roadmapId: "expressjs",
    category: "Express.js",
    subtopic: "Middleware",
    question: "How does middleware work in Express.js? (Including centralized Error Handling)",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Middleware functions sit *between* the incoming request and the final route response. Each receives `(req, res, next)` and can inspect/modify `req`/`res`, send a response early, or call `next()` to pass control forward. **Error-handling middleware** has **4 arguments**: `(err, req, res, next)` and is mounted *last*.",
    gujaratiExplanation:
      "Middleware એ request અને final response વચ્ચે ચાલતું function `(req, res, next)` છે (જેમ કે auth check, logging, validation). **Error-handling middleware** માં 4 parameters `(err, req, res, next)` હોય છે અને તે સૌથી છેલ્લે મુકાય છે.",
    realLifeExample:
      "Airport security checkpoints: ID check → Luggage scan → Boarding gate. If any checkpoint stops you, you never reach the plane; otherwise each says `next()`.",
    interviewAnswer:
      "Express executes middleware sequentially in registration order. Middleware types include application-level (`app.use`), router-level, built-in (`express.json`), third-party (`cors`, `helmet`, `morgan`), and error-handling middleware `(err, req, res, next)`. Calling `next(err)` skips remaining normal handlers and jumps straight to the error middleware for consistent JSON error responses.",
    followUpQuestions: [
      "What happens if a middleware neither calls `next()` nor sends a response?",
      "Why must error-handling middleware have all 4 parameters even if `next` is unused?",
      "What order should `cors`, `express.json`, routes, 404 handler, and error middleware be in?",
    ],
    practicalExample:
      "Centralized error handler in Express:\n```javascript\napp.use((err, req, res, next) => {\n  const status = err.statusCode || 500;\n  res.status(status).json({\n    success: false,\n    message: err.message || \"Internal Server Error\",\n  });\n});\n```",
    quiz: {
      question: "How many parameters identify an Express error-handling middleware?",
      options: ["2 (req, res)", "3 (req, res, next)", "4 (err, req, res, next)"],
      correctIndex: 2,
      explanation: "Express specifically inspects `fn.length === 4` to treat middleware as an error handler.",
    },
    answer:
      "Middleware runs sequentially with `(req, res, next)`. Calling `next()` proceeds; `next(err)` jumps to the 4-argument `(err, req, res, next)` error handler mounted last.",
  },
  {
    _id: "cv-express-auth-mvc-2",
    roadmapId: "expressjs",
    category: "Express.js",
    subtopic: "JWT",
    question: "Explain Authentication vs Authorization, JWT, Cookies, and MVC Architecture.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Authentication** verifies *who* you are (login). **Authorization** checks *what* you are allowed to do (admin vs user). **JWT** (Header.Payload.Signature) proves identity statelessly. Store tokens in **`HttpOnly`, `Secure`, `SameSite` cookies** instead of `localStorage` to defend against XSS. **MVC** separates Routes → Controllers → Services/Models for clean structure.",
    gujaratiExplanation:
      "**Authentication** એટલે 'તમે કોણ છો?' (login) અને **Authorization** એટલે 'તમને શું કરવાની પરવાનગી છે?' (role check). **JWT** tokens `HttpOnly` Cookie માં રાખવા વધુ સુરક્ષિત છે. **MVC** code ને Model, Controller અને Routes માં cleanly વહેંચે છે.",
    realLifeExample:
      "Your office ID card proves who you are (**Authentication**). Whether that card opens the server room door depends on your permissions (**Authorization**).",
    interviewAnswer:
      "Authentication confirms identity (401 on failure); Authorization checks permissions/roles (403 on failure). Passwords must be hashed with `bcrypt`/`argon2`. JWTs are signed (not encrypted — never store secrets in payloads) and best delivered via `HttpOnly; Secure; SameSite` cookies. MVC (plus optional Service/Repository layers) keeps controllers thin and testable.",
    followUpQuestions: [
      "What is the difference between HTTP 401 and 403?",
      "Is a JWT payload encrypted or just Base64URL encoded?",
      "Why shouldn't you store sensitive data inside a JWT payload?",
    ],
    practicalExample:
      "Role-based authorization middleware:\n```javascript\nconst authorize = (...roles) => (req, res, next) => {\n  if (!roles.includes(req.user.role)) {\n    return res.status(403).json({ message: \"Forbidden\" });\n  }\n  next();\n};\n```",
    quiz: {
      question: "Which HTTP status code should be returned when a logged-in user lacks permission for an admin route?",
      options: ["401 Unauthorized", "403 Forbidden", "404 Not Found"],
      correctIndex: 1,
      explanation: "401 means unauthenticated; 403 means authenticated but lacking permission.",
    },
    answer:
      "Authentication (401) verifies identity; Authorization (403) verifies permissions. Use signed JWTs in `HttpOnly` cookies (never secrets in payload) and structure apps cleanly with MVC/Service layers.",
  },
  {
    _id: "cv-express-security-3",
    roadmapId: "expressjs",
    category: "Express.js",
    subtopic: "API Security",
    question: "How would you design a scalable authentication system with API security and file uploads?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "Combine **short-lived Access Tokens (15 min)** + **rotating Refresh Tokens (7–30 days)** stored hashed in DB/Redis in `HttpOnly` cookies so compromised tokens expire quickly and can be revoked instantly. Protect APIs with `helmet`, strict `cors`, rate limiting, input validation (Zod/express-validator), and direct-to-cloud signed URLs (S3/Cloudinary) for file uploads.",
    gujaratiExplanation:
      "Scalable Auth માટે ટૂંકા સમયનો **Access Token (15 min)** અને database/Redis માં store થતો **Refresh Token (rotation સાથે)** વાપરો. Security માટે `helmet`, `cors`, rate limit, validation અને file upload માટે S3/Cloudinary signed URLs વાપરો.",
    realLifeExample:
      "An Access Token is a daily visitor pass that expires every evening. A Refresh Token is your verified passport kept locked safely to issue tomorrow's pass — and HR can revoke it anytime.",
    interviewAnswer:
      "I use dual-token auth: short-lived stateless JWT access tokens for fast horizontally-scaled verification, plus opaque/hashed rotating refresh tokens persisted in Redis/DB with reuse detection for instant revocation/logout-everywhere. For API security: Zod validation, Helmet headers, explicit CORS allowlists, Redis-backed rate limiting, parameterized queries/Mongo sanitization, and bcrypt/argon2 password hashing. For file uploads, validate MIME/size and upload directly to S3/Cloudinary via presigned URLs instead of streaming large files through Express.",
    followUpQuestions: [
      "What is refresh token reuse detection and why does it matter?",
      "How do you defend against both XSS and CSRF when using cookies?",
      "Why are presigned S3 URLs better than storing uploads on the Express server disk?",
    ],
    practicalExample:
      "Secure cookie flags for refresh token:\n```javascript\nres.cookie(\"refreshToken\", token, {\n  httpOnly: true,\n  secure: process.env.NODE_ENV === \"production\",\n  sameSite: \"lax\",\n  maxAge: 7 * 24 * 60 * 60 * 1000,\n});\n```",
    quiz: {
      question: "Why do scalable auth systems pair short-lived Access Tokens with stored Refresh Tokens?",
      options: [
        "To eliminate the need for HTTPS",
        "To balance fast stateless verification with safe token revocation",
        "Because browsers cannot send cookies over POST",
      ],
      correctIndex: 1,
      explanation: "Short access tokens limit damage if leaked, while persisted refresh tokens allow instant revocation.",
    },
    answer:
      "Use short-lived access tokens + rotating persisted refresh tokens in `HttpOnly` cookies, layered security (Helmet, CORS, rate limit, Zod, sanitization), and presigned cloud URLs for uploads.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 9. MongoDB – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-mongo-intro-1",
    roadmapId: "mongodb",
    category: "MongoDB",
    subtopic: "SQL vs NoSQL",
    question: "What is MongoDB, SQL vs NoSQL, and Databases, Collections, and Documents?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**MongoDB** is a NoSQL document database storing data as flexible JSON-like **BSON Documents** inside **Collections** (similar to SQL tables) inside a **Database**. SQL databases use fixed tables/rows with strong relations; NoSQL shines for flexible schemas, hierarchical data, and horizontal scaling.",
    gujaratiExplanation:
      "**MongoDB** એ NoSQL database છે જે JSON જેવા **Documents** ને **Collections** (SQL table જેવું) માં રાખે છે. SQL fixed tables અને joins માટે ઉત્તમ છે, જ્યારે NoSQL flexible schema અને fast scaling માટે સારો છે.",
    realLifeExample:
      "SQL is a strict Excel spreadsheet where every row must fill the exact same columns. MongoDB is a filing folder of flexible JSON forms where one user can include extra fields without changing the whole folder.",
    interviewAnswer:
      "Mapping: SQL Database → MongoDB Database, Table → Collection, Row → Document (BSON), Primary Key → `_id` (ObjectId). Choose SQL for heavily relational, multi-table financial/ERP data; choose MongoDB when schema evolves rapidly, reads match nested document shapes, or you need horizontal sharding.",
    followUpQuestions: [
      "What is BSON and how does it differ from JSON?",
      "What is stored inside a MongoDB `ObjectId`?",
      "What is MongoDB's default port number? (27017)",
    ],
    practicalExample:
      "A single MongoDB Document in the `courses` collection:\n```json\n{\n  \"_id\": \"665a1b2c3d4e5f6a7b8c9d0e\",\n  \"title\": \"MERN Stack\",\n  \"tags\": [\"mongodb\", \"express\", \"react\", \"node\"],\n  \"published\": true\n}\n```",
    quiz: {
      question: "What is the MongoDB equivalent of a SQL Table Row?",
      options: ["Collection", "Document", "Database"],
      correctIndex: 1,
      explanation: "A MongoDB Document corresponds to a single row in a SQL table.",
    },
    answer:
      "MongoDB stores BSON Documents inside Collections. SQL fits structured relational data; NoSQL/MongoDB fits flexible schemas, nested data, and horizontal scaling.",
  },
  {
    _id: "cv-mongo-crud-1",
    roadmapId: "mongodb",
    category: "MongoDB",
    subtopic: "CRUD Operations",
    question: "Explain CRUD Operations, MongoDB Queries, and common Operators ($set, $gt, $in, $push).",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "MongoDB CRUD uses `insertOne`/`insertMany`, `find`/`findOne`, `updateOne`/`updateMany` (with atomic operators like `$set`, `$inc`, `$push`), and `deleteOne`/`deleteMany`. Query operators filter cleanly: `$gt`, `$lt`, `$in`, `$and`, `$or`, `$regex`.",
    gujaratiExplanation:
      "MongoDB CRUD માં `insertOne`, `find`, `updateOne` (`$set`, `$inc`, `$push` સાથે), અને `deleteOne` વપરાય છે. `$set` ફક્ત જરૂરી field જ update કરે છે — આખું document overwrite નથી કરતું.",
    realLifeExample:
      "Using `$set` is like correcting only the phone number on a form. Updating without it would be like throwing away the whole form and writing a blank new one.",
    interviewAnswer:
      "MongoDB queries accept JSON filter documents plus projection options to limit returned fields. Always use update operators (`$set`, `$unset`, `$inc`, `$addToSet`) to perform atomic partial updates and avoid overwriting unrelated fields.",
    followUpQuestions: [
      "What is the difference between `$push` and `$addToSet`?",
      "What does projection `{ password: 0 }` do in `find()`?",
      "How does `upsert: true` work in `updateOne()`?",
    ],
    practicalExample:
      "Find published intermediate courses and increment views:\n```javascript\ndb.courses.find({ level: { $in: [\"beginner\", \"intermediate\"] }, views: { $gt: 100 } });\ndb.courses.updateOne({ slug: \"react\" }, { $inc: { views: 1 }, $set: { featured: true } });\n```",
    quiz: {
      question: "Which MongoDB update operator adds a value to an array ONLY if it is not already present?",
      options: ["$push", "$addToSet", "$inc"],
      correctIndex: 1,
      explanation: "`$addToSet` treats the array like a set and avoids inserting duplicate values.",
    },
    answer:
      "Use `insertOne/Many`, `find/One`, `updateOne/Many` with atomic operators (`$set`, `$inc`, `$addToSet`), and `deleteOne/Many` along with filter operators (`$gt`, `$in`, `$or`).",
  },
  {
    _id: "cv-mongo-mongoose-2",
    roadmapId: "mongodb",
    category: "MongoDB",
    subtopic: "Mongoose",
    question: "Explain Mongoose Schema & Models, Embedding vs Referencing, and `.populate()`.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Mongoose** is an ODM that adds structured Schemas, validation, middleware hooks, and Models on top of MongoDB. **Embedding** stores related data directly inside the parent document (fast reads). **Referencing** stores `ObjectId` links between collections (better for large/shared data), resolved with `.populate()` or `$lookup`.",
    gujaratiExplanation:
      "**Mongoose** MongoDB પર Schema, validation અને Models આપે છે. નાના, સાથે વંચાતા data ને **Embed** કરો અને મોટા/shared data ને **Reference** (`ObjectId`) કરીને `.populate()` અથવા `$lookup` થી લાવો.",
    realLifeExample:
      "Embedding is printing your home address directly on your ID card. Referencing is writing a locker number that points to another room where full details are stored.",
    interviewAnswer:
      "A Mongoose Schema defines field types, defaults, indexes, and validators; a Model compiles that schema into a class to query a collection. I embed bounded 1-to-few data accessed together (e.g., address inside user) and reference unbounded 1-to-many/many-to-many data (e.g., orders, comments). Remember `.populate()` runs extra queries in Node — use `$lookup` when complex server-side filtering/sorting is required.",
    followUpQuestions: [
      "What does `.lean()` do in Mongoose and why does it improve read speed?",
      "What is the 16MB document size limit in MongoDB?",
      "How does `.populate()` compare to SQL JOIN / MongoDB `$lookup`?",
    ],
    practicalExample:
      "Schema reference + `.populate()`:\n```javascript\nconst topicSchema = new mongoose.Schema({\n  title: { type: String, required: true },\n  course: { type: mongoose.Schema.Types.ObjectId, ref: \"Course\" },\n});\nconst topics = await Topic.find().populate(\"course\", \"title\").lean();\n```",
    quiz: {
      question: "When should you prefer Referencing over Embedding in MongoDB?",
      options: [
        "When data is tiny and never changes",
        "When related arrays can grow unboundedly or are shared across many documents",
        "Always — MongoDB does not support nested objects",
      ],
      correctIndex: 1,
      explanation: "Unbounded arrays can hit MongoDB's 16MB document limit and cause heavy rewrites.",
    },
    answer:
      "Mongoose adds schemas/validation/models. Embed bounded co-read data; reference unbounded/shared data and join via `.populate()` (with `.lean()`) or `$lookup`.",
  },
  {
    _id: "cv-mongo-perf-3",
    roadmapId: "mongodb",
    category: "MongoDB",
    subtopic: "Database Optimization",
    question: "Explain Aggregation Pipeline, Indexing, Transactions, and how to fix MongoDB performance issues.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "The **Aggregation Pipeline** transforms documents through stages (`$match`, `$group`, `$lookup`, `$project`, `$sort`). **Indexes** (B-Tree) stop MongoDB from scanning every document (`COLLSCAN`). **Transactions** guarantee multi-document ACID updates on replica sets. To optimize slow DB queries: inspect `.explain(\"executionStats\")`, add compound indexes following the **ESR rule**, project only needed fields, and use cursor pagination.",
    gujaratiExplanation:
      "**Aggregation Pipeline** (`$match`, `$group`, `$sort`) data analysis માટે વપરાય છે. **Indexing** full collection scan અટકાવે છે. Slow queries સુધારવા `.explain(\"executionStats\")` ચકાસો, યોગ્ય compound index બનાવો, ફક્ત જરૂરી fields જ મંગાવો અને pagination વાપરો.",
    realLifeExample:
      "An Index is the alphabetical index at the back of a 1,000-page textbook — you jump directly to page 412 instead of reading every page from page 1.",
    interviewAnswer:
      "I optimize MongoDB by running `.explain(\"executionStats\")` to replace `COLLSCAN` with `IXSCAN`. I order compound indexes by **Equality → Sort → Range (ESR)**, place `$match` and `$project` early in aggregation pipelines, use `.lean()` and projections to reduce payload/memory, implement cursor-based pagination instead of large `skip()`, and use Replica Set multi-document transactions only when strict atomicity across documents is required. Note that excessive indexes slow writes and consume RAM.",
    followUpQuestions: [
      "What is the ESR (Equality, Sort, Range) rule for compound indexes?",
      "What is a Covered Query in MongoDB?",
      "What is the difference between Replication and Sharding?",
    ],
    practicalExample:
      "Aggregation pipeline with `$match` first:\n```javascript\nconst stats = await Order.aggregate([\n  { $match: { status: \"paid\" } },\n  { $group: { _id: \"$category\", revenue: { $sum: \"$total\" } } },\n  { $sort: { revenue: -1 } },\n]);\n```",
    quiz: {
      question: "Which stage should normally appear as EARLY as possible in a MongoDB Aggregation Pipeline?",
      options: ["$sort", "$match", "$lookup"],
      correctIndex: 1,
      explanation: "Placing `$match` early reduces document volume before expensive grouping, joining, or sorting stages.",
    },
    answer:
      "Inspect `.explain(\"executionStats\")`, add ESR compound indexes, put `$match` early in pipelines, project/lean reads, use cursor pagination, and reserve transactions for multi-doc atomicity.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 10. MySQL and SQL
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-sql-basics-1",
    roadmapId: "mysql-sql",
    category: "MySQL and SQL",
    subtopic: "Primary Key and Foreign Key",
    question: "What is SQL, Databases & Tables, Data Types, Primary Key, and Foreign Key?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**SQL** (Structured Query Language) manages relational databases like MySQL and PostgreSQL. Data lives in **Tables** (rows & columns) with strict data types (`INT`, `VARCHAR`, `DECIMAL`, `BOOLEAN`, `DATETIME`). A **Primary Key** uniquely identifies each row (`NOT NULL`, `UNIQUE`); a **Foreign Key** links a row to another table's Primary Key.",
    gujaratiExplanation:
      "**SQL** એ relational database (MySQL/PostgreSQL) ની ભાષા છે. **Primary Key** દરેક row ને unique ઓળખ આપે છે, અને **Foreign Key** બે tables વચ્ચે સંબંધ (relationship) બનાવે છે.",
    realLifeExample:
      "Your Employee ID is a **Primary Key** in the `employees` table. On your laptop assignment sheet (`assets` table), that Employee ID is a **Foreign Key** pointing back to you.",
    interviewAnswer:
      "SQL enforces structured schemas and referential integrity across normalized tables. Primary Keys uniquely identify rows (typically indexed automatically), while Foreign Keys reference another table's primary/unique key and prevent orphan records via constraints (`ON DELETE CASCADE` / `RESTRICT`).",
    followUpQuestions: [
      "What is the difference between a Primary Key and a UNIQUE key?",
      "What is the difference between `CHAR` and `VARCHAR`?",
      "Why use `DECIMAL` instead of `FLOAT` for money?",
    ],
    practicalExample:
      "Create linked `users` and `orders` tables:\n```sql\nCREATE TABLE users (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  email VARCHAR(255) NOT NULL UNIQUE\n);\nCREATE TABLE orders (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  user_id INT NOT NULL,\n  amount DECIMAL(10, 2) NOT NULL,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);\n```",
    quiz: {
      question: "Which key can contain NULL values and duplicates in a child table to link to a parent table?",
      options: ["Primary Key", "Foreign Key", "Composite Primary Key"],
      correctIndex: 1,
      explanation: "A Foreign Key can repeat (e.g., many orders per user) and be NULL if the relationship is optional.",
    },
    answer:
      "SQL stores strongly typed rows in relational tables. Primary Keys uniquely identify each row (NOT NULL, UNIQUE); Foreign Keys link rows across tables to enforce referential integrity.",
  },
  {
    _id: "cv-sql-crud-1",
    roadmapId: "mysql-sql",
    category: "MySQL and SQL",
    subtopic: "SELECT, INSERT, UPDATE, DELETE",
    question: "Explain SELECT, INSERT, UPDATE, DELETE, WHERE, and ORDER BY in SQL.",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "`SELECT` reads data, `INSERT` adds rows, `UPDATE` modifies existing rows, and `DELETE` removes rows. `WHERE` filters which rows are affected (always include `WHERE` on `UPDATE`/`DELETE`!). `ORDER BY` sorts results (`ASC`/`DESC`).",
    gujaratiExplanation:
      "`SELECT` વાંચવા, `INSERT` ઉમેરવા, `UPDATE` બદલવા અને `DELETE` કાઢવા માટે વપરાય છે. `WHERE` થી શરત મુકાય છે (UPDATE/DELETE માં હંમેશા WHERE રાખો!) અને `ORDER BY` થી sorting થાય છે.",
    realLifeExample:
      "Running `UPDATE` or `DELETE` without `WHERE` is like sending a birthday email to every customer when you only meant to email one person!",
    interviewAnswer:
      "Core DML statements are `SELECT`, `INSERT`, `UPDATE`, and `DELETE`. Use explicit column lists instead of `SELECT *`, always parameterize user inputs (`?` placeholders) to prevent SQL injection, and use `ORDER BY` with `LIMIT`/`OFFSET` for deterministic pagination.",
    followUpQuestions: [
      "What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?",
      "Why should you avoid `SELECT *` in production queries?",
      "How do prepared statements stop SQL Injection?",
    ],
    practicalExample:
      "Basic SQL CRUD:\n```sql\nSELECT name, email FROM users WHERE active = 1 ORDER BY created_at DESC LIMIT 10;\nUPDATE users SET active = 0 WHERE id = 42;\nDELETE FROM sessions WHERE expires_at < NOW();\n```",
    quiz: {
      question: "Which command removes all rows quickly and resets auto-increment WITHOUT allowing a row-level WHERE filter?",
      options: ["DELETE", "TRUNCATE", "SELECT"],
      correctIndex: 1,
      explanation: "`TRUNCATE` drops and recreates table storage fast and cannot take a `WHERE` clause.",
    },
    answer:
      "Use `SELECT`, `INSERT`, `UPDATE`, `DELETE` with parameterized `WHERE` filters (critical for updates/deletes) and `ORDER BY` + `LIMIT` for sorted pages.",
  },
  {
    _id: "cv-sql-joins-2",
    roadmapId: "mysql-sql",
    category: "MySQL and SQL",
    subtopic: "Joins",
    question: "Explain SQL Joins, GROUP BY vs HAVING, and Subqueries.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**JOINs** combine rows from related tables: `INNER JOIN` (matching rows only), `LEFT JOIN` (all left + matching right), `RIGHT JOIN`, `FULL OUTER JOIN`. **`WHERE`** filters *individual rows* before grouping; **`HAVING`** filters *grouped aggregates* after `GROUP BY`. **Subqueries** nest one query inside another (often replaceable by JOINs or CTEs).",
    gujaratiExplanation:
      "**JOIN** બે tables નો ડેટા જોડે છે (`INNER` = ફક્ત match, `LEFT` = ડાબા table ના બધા + match). **`WHERE`** group કરતા પહેલા row filter કરે છે, જ્યારે **`HAVING`** `GROUP BY` પછી group ના result (જેમ કે `COUNT(*) > 5`) filter કરે છે.",
    realLifeExample:
      "An `INNER JOIN` of Students and Library Books shows only students who borrowed a book. A `LEFT JOIN` shows *every* student — with `NULL` next to those who haven't borrowed one.",
    interviewAnswer:
      "Logical SQL execution order explains `WHERE` vs `HAVING`: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`. Therefore `WHERE` cannot reference aggregate functions like `SUM()`, whereas `HAVING` can. For complex nested logic, CTEs (`WITH`) are usually clearer than deeply nested correlated subqueries.",
    followUpQuestions: [
      "What is the logical execution order of a SQL query?",
      "What is a Self Join and give a real use case (e.g., employee → manager)?",
      "What is the difference between `UNION` and `UNION ALL`?",
    ],
    practicalExample:
      "Find customers with more than 3 paid orders:\n```sql\nSELECT u.name, COUNT(o.id) AS total_orders\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) > 3\nORDER BY total_orders DESC;\n```",
    quiz: {
      question: "Which clause filters results AFTER `GROUP BY` aggregation?",
      options: ["WHERE", "HAVING", "ORDER BY"],
      correctIndex: 1,
      explanation: "`HAVING` filters grouped rows after aggregate functions like `COUNT()` or `SUM()` are computed.",
    },
    answer:
      "Use `INNER`/`LEFT`/`RIGHT`/`FULL` JOINs to merge tables. `WHERE` filters raw rows before grouping; `HAVING` filters grouped aggregates after `GROUP BY`.",
  },
  {
    _id: "cv-sql-advanced-3",
    roadmapId: "mysql-sql",
    category: "MySQL and SQL",
    subtopic: "Normalization",
    question: "Explain Indexes, Normalization (1NF–3NF), ACID Transactions, and classic SQL Interview Queries.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "**Normalization** organizes tables to remove duplicate data and update anomalies (`1NF`: atomic values, `2NF`: no partial key dependency, `3NF`: no transitive dependency). **Transactions** guarantee **ACID** (Atomicity, Consistency, Isolation, Durability). **Indexes** accelerate reads (at a slight write cost). Classic query: find the **2nd highest salary**.",
    gujaratiExplanation:
      "**Normalization** duplicate data ઘટાડે છે (`1NF`, `2NF`, `3NF`). **ACID Transactions** ખાતરી આપે છે કે પૈસા transfer જેવું કામ પૂરેપૂરું થાય અથવા બિલકુલ ન થાય (Rollback). **Indexes** query ઝડપી બનાવે છે.",
    realLifeExample:
      "Bank transfer ACID: deducting ₹5,000 from A and adding ₹5,000 to B must happen as **one atomic transaction**. If power fails halfway, the entire transfer rolls back so money never vanishes.",
    interviewAnswer:
      "Normalization reduces redundancy and anomalies up to 3NF/BCNF, while selective denormalization optimizes heavy read reporting. InnoDB B-Tree indexes speed `WHERE`/`JOIN`/`ORDER BY` queries — verified with `EXPLAIN`. Transactions enforce ACID properties using locking/MVCC across isolation levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`).",
    followUpQuestions: [
      "What are Dirty Reads, Non-Repeatable Reads, and Phantom Reads?",
      "What is a Clustered Index vs Non-Clustered Index?",
      "How do Window Functions (`DENSE_RANK()`, `ROW_NUMBER()`) simplify top-N per group queries?",
    ],
    practicalExample:
      "Find the 2nd highest salary cleanly using `DENSE_RANK()`:\n```sql\nWITH ranked AS (\n  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT DISTINCT salary FROM ranked WHERE rnk = 2;\n```",
    quiz: {
      question: "What does the 'A' in ACID transactions stand for?",
      options: ["Aggregation", "Atomicity (all or nothing)", "Authorization"],
      correctIndex: 1,
      explanation: "Atomicity guarantees that either all operations in a transaction succeed or none take effect.",
    },
    answer:
      "Normalize through 3NF to prevent anomalies, apply ACID transactions for critical multi-step writes, verify B-Tree index usage with `EXPLAIN`, and master Window Functions for interview queries.",
  },
];
