import type { WorkbookExtra } from "./workbookExtrasWebJs";

export const WORKBOOK_EXTRAS_BACKEND: Record<string, WorkbookExtra> = {
  // ─── 7. Node.js ───────────────────────────────────────────────────────────
  "cv-node-intro-1": {
    visualExplanation: {
      title: "Where Node.js Sits",
      steps: [
        { label: "V8 Engine", detail: "Executes JavaScript fast" },
        { label: "libuv", detail: "Async I/O & event loop" },
        { label: "npm / npx", detail: "Install vs run packages" },
        { label: "ESM / CJS", detail: "import vs require" },
      ],
    },
    howItWorks: [
      "Node.js embeds Chrome's V8 engine outside the browser so JS can talk to files, networks, and databases.",
      "`package.json` lists your scripts and dependencies; `package-lock.json` locks exact installed versions.",
      "Use `npm install` to add libraries permanently and `npx` to run CLI tools without cluttering global installs.",
      "Follow your project's module system (`import/export` for ESM when `\"type\": \"module\"`, else `require`).",
    ],
    commonMistakes: [
      "Calling Node.js a programming language or framework — it is a **JavaScript runtime**!",
      "Committing the huge `node_modules/` folder to Git instead of ignoring it in `.gitignore`.",
      "Mixing `require()` and `import` syntax inside the same file.",
    ],
    practiceTasks: [
      "Inspect `backend/package.json` in CodeVerse and label `dependencies` vs `devDependencies`.",
      "Run `node -v` and `npm -v` in your terminal.",
      "Split a tiny `add(a, b)` helper into `math.js` and import it in `app.js` using ES Modules.",
    ],
  },
  "cv-node-arch-2": {
    visualExplanation: {
      title: "Node.js Non-Blocking Architecture",
      steps: [
        { label: "JS Thread", detail: "Single main call stack" },
        { label: "libuv Queue", detail: "Offloads files/DB/net" },
        { label: "OS / Pool", detail: "Kernel or 4 threads" },
        { label: "Event Loop", detail: "Timers→Poll→Check→Close" },
      ],
    },
    howItWorks: [
      "Incoming requests enter the single main JS thread.",
      "Slow I/O (network sockets, DB queries, file reads) is handed off to libuv and OS async primitives.",
      "While waiting, Node immediately serves other users without stalling.",
      "When I/O finishes, the Event Loop runs the callback in the appropriate phase and drains microtasks (`nextTick`, Promises) in between.",
    ],
    commonMistakes: [
      "Using synchronous `fs.readFileSync()` inside API routes — freezes ALL users at once!",
      "Thinking Node.js uses zero background threads (libuv actually maintains a default 4-thread pool for fs/crypto/DNS).",
      "Running massive synchronous loops (heavy CPU math) directly on the main thread.",
    ],
    practiceTasks: [
      "Replace a `fs.readFileSync` snippet with `await fs.promises.readFile`.",
      "Draw the Event Loop phase order: Timers → Pending → Poll → Check → Close.",
      "Predict order between `setTimeout(..., 0)`, `setImmediate(...)`, `Promise.resolve().then(...)`, and `process.nextTick(...)`.",
    ],
  },
  "cv-node-fs-streams-2": {
    visualExplanation: {
      title: "Reading a Large File with Streams",
      steps: [
        { label: "Readable", detail: "Reads small chunk" },
        { label: "Transform", detail: "Compresses / edits chunk" },
        { label: "Writable", detail: "Saves chunk to disk/net" },
        { label: "Low RAM", detail: "Never loads whole file!" },
      ],
    },
    howItWorks: [
      "Streams split big files (CSV exports, videos, logs) into tiny chunks (Buffers).",
      "Each chunk flows from Readable → optional Transform → Writable using `stream.pipeline()`.",
      "Memory stays tiny and flat even for multi-GB files.",
      "Secrets and environment values stay in `.env` (`process.env`) and never in source code.",
    ],
    commonMistakes: [
      "Reading huge files into RAM with `fs.readFile()` and crashing servers with Out-Of-Memory errors.",
      "Using `.pipe()` without proper error handling — prefer `stream.pipeline()`.",
      "Hardcoding database passwords or JWT secrets directly inside `.js` files.",
    ],
    practiceTasks: [
      "List the 4 Stream types (`Readable`, `Writable`, `Duplex`, `Transform`) with one real example each.",
      "Create a `.env.example` template listing placeholder variable names with no real secrets.",
      "Copy a text file using `fs.createReadStream` and `stream.pipeline`.",
    ],
  },
  "cv-node-scaling-3": {
    visualExplanation: {
      title: "Scaling & Graceful Shutdown Flow",
      steps: [
        { label: "Load Balancer", detail: "Splits traffic across pods" },
        { label: "Worker Threads", detail: "Runs CPU-heavy jobs" },
        { label: "SIGTERM", detail: "Stops new connections" },
        { label: "Drain & Close", detail: "Closes DB cleanly" },
      ],
    },
    howItWorks: [
      "Scale across multiple CPU cores using container replicas or `cluster` behind a load balancer.",
      "Move CPU-heavy work (image resize, PDF creation) into `worker_threads` or async Redis/BullMQ queues.",
      "Handle stream backpressure automatically via `stream.pipeline()`.",
      "On `SIGTERM`, stop accepting new traffic, finish active requests, close MongoDB/Redis, and exit cleanly.",
    ],
    commonMistakes: [
      "Killing a running server hard without finishing in-flight database writes.",
      "Swallowing `uncaughtException` and leaving the Node process running in a corrupted state.",
      "Forgetting to remove event listeners or close streams, causing silent memory leaks.",
    ],
    practiceTasks: [
      "Compare `cluster`, `worker_threads`, and `child_process` in a 3-row table.",
      "Inspect `backend/server.js` in CodeVerse to trace how graceful shutdown works.",
      "Explain how you would debug rising RAM usage with `node --inspect` Heap Snapshots.",
    ],
  },

  // ─── 8. Express.js ────────────────────────────────────────────────────────
  "cv-express-server-1": {
    visualExplanation: {
      title: "Express Request Lifecycle",
      steps: [
        { label: "HTTP Request", detail: "GET /api/health" },
        { label: "express.json()", detail: "Parses JSON body" },
        { label: "Route Match", detail: "Finds matching handler" },
        { label: "res.json()", detail: "Sends status + JSON" },
      ],
    },
    howItWorks: [
      "Express listens on a port and matches incoming HTTP method + path to registered routes.",
      "`req.params` extracts path IDs (`/users/:id`), `req.query` reads filters (`?page=2`), `req.body` reads submitted JSON.",
      "Split larger APIs cleanly using `express.Router()` per feature (auth, courses, progress).",
      "Always respond with an explicit status code (`200`, `201`, `400`, `404`).",
    ],
    commonMistakes: [
      "Forgetting `app.use(express.json())` and wondering why `req.body` is `undefined`!",
      "Mixing up `req.params` (`/users/5`) and `req.query` (`/users?id=5`).",
      "Putting every route and database query inside one huge `server.js` file.",
    ],
    practiceTasks: [
      "Write an Express `/api/todos` router with GET, POST, PATCH, and DELETE handlers.",
      "Add a `GET /api/greet/:name?lang=gu` endpoint reading both `params` and `query`.",
      "Test all 4 endpoints in Postman and verify status codes.",
    ],
  },
  "cv-express-middleware-2": {
    visualExplanation: {
      title: "Middleware Pipeline Order",
      steps: [
        { label: "CORS / Helmet", detail: "Security headers" },
        { label: "JSON Parser", detail: "Reads req.body" },
        { label: "Auth / Validate", detail: "Calls next() or stops" },
        { label: "Route Handler", detail: "Business logic" },
        { label: "Error Handler", detail: "4 args: (err,req,res,next)" },
      ],
    },
    howItWorks: [
      "Express executes middleware functions strictly in the order you register them with `app.use()`.",
      "Each middleware inspects/enriches `req` or `res`, then calls `next()` to continue or sends an early response.",
      "Calling `next(error)` skips all normal routes and jumps directly to the 4-argument error middleware.",
      "Error handlers sanitize messages so stack traces and secrets never leak in production.",
    ],
    commonMistakes: [
      "Forgetting to call `next()` (or send a response) — the browser request hangs forever!",
      "Omitting the 4th `next` parameter on the error middleware (Express won't recognize it as an error handler!).",
      "Mounting the error handler or 404 handler *before* your routes.",
    ],
    practiceTasks: [
      "Write a simple request logger middleware printing method, URL, and response time in ms.",
      "Trace what happens when a controller calls `next(new ApiError(404, \"Not found\"))`.",
      "Check `backend/app.js` in CodeVerse to confirm the exact middleware order.",
    ],
  },
  "cv-express-auth-mvc-2": {
    visualExplanation: {
      title: "MVC Layer Separation & Auth Checks",
      steps: [
        { label: "Route", detail: "Maps URL + middleware" },
        { label: "Controller", detail: "Handles req / res" },
        { label: "Service", detail: "Business rules & logic" },
        { label: "Model / Repo", detail: "Database queries" },
      ],
    },
    howItWorks: [
      "Authentication proves identity (returns `401` if invalid/missing).",
      "Authorization verifies role or record ownership (returns `403` if denied).",
      "JWTs contain 3 Base64URL parts (`Header.Payload.Signature`) — signed against tampering, **not encrypted**!",
      "MVC + Service layering keeps HTTP handling, business rules, and DB queries cleanly testable.",
    ],
    commonMistakes: [
      "Putting passwords or sensitive secrets inside a JWT payload (anyone can Base64-decode it!).",
      "Checking `role === 'admin'` only in React UI without checking it in Express middleware.",
      "Writing raw MongoDB queries directly inside Express route callbacks.",
    ],
    practiceTasks: [
      "Decode a sample JWT on jwt.io (never paste real prod tokens!) and identify its 3 parts.",
      "Write an `authorize(...roles)` middleware returning `403 Forbidden`.",
      "Trace CodeVerse's auth flow across `auth.routes.js → auth.controller.js → auth.service.js → auth.repository.js`.",
    ],
  },
  "cv-express-security-3": {
    visualExplanation: {
      title: "Dual-Token Auth & Layered Security",
      steps: [
        { label: "Login", detail: "Verify bcrypt/argon2 hash" },
        { label: "Access (15m)", detail: "Fast stateless checks" },
        { label: "Refresh (7d)", detail: "HttpOnly cookie + rotate" },
        { label: "Security Stack", detail: "Helmet, CORS, Limit, Zod" },
      ],
    },
    howItWorks: [
      "Short-lived access tokens minimize risk if leaked; rotating persisted refresh tokens allow instant revocation.",
      "Layer defenses: Helmet headers, narrow CORS allowlist, Redis rate limits, input validation, and parameterized DB queries.",
      "Validate uploaded file size and actual MIME type, generate safe filenames, and store files on S3/Cloudinary via presigned URLs.",
    ],
    commonMistakes: [
      "Storing long-lived (30-day) JWTs in `localStorage` with zero way to revoke them.",
      "Thinking `cors({ origin: '*' })` is safe alongside `credentials: true` (browsers reject it and it's insecure).",
      "Saving user-uploaded files on local disk inside ephemeral Docker containers.",
    ],
    practiceTasks: [
      "Review CodeVerse's `backend/app.js` and tick off each item on the PDF security checklist.",
      "Draw the token refresh flow when an access token returns `401`.",
      "List 4 checks required before accepting a file upload.",
    ],
  },

  // ─── 9. MongoDB ───────────────────────────────────────────────────────────
  "cv-mongo-intro-1": {
    visualExplanation: {
      title: "SQL vs MongoDB Naming Map",
      steps: [
        { label: "Database", detail: "Database ↔ Database" },
        { label: "Collection", detail: "Table ↔ Collection" },
        { label: "Document", detail: "Row ↔ BSON Document" },
        { label: "_id", detail: "Primary Key ↔ ObjectId" },
      ],
    },
    howItWorks: [
      "MongoDB organizes data as flexible JSON-like **BSON Documents** inside **Collections**.",
      "Every document automatically gets a unique `_id` (`ObjectId`) acting as its primary key.",
      "Choose MongoDB for flexible/nested shapes and horizontal scaling; choose SQL for strict multi-table relations and constraints.",
    ],
    commonMistakes: [
      "Saying 'MongoDB is always better than SQL' — pick the database based on data shape & query patterns!",
      "Forgetting that BSON supports extra types JSON doesn't (`Date`, `ObjectId`, `Decimal128`).",
      "Letting documents in the same collection drift wildly with inconsistent field names.",
    ],
    practiceTasks: [
      "Design one sample `user` document with nested `address` and `skills` array.",
      "Write down 2 scenarios where SQL wins and 2 scenarios where MongoDB wins.",
      "Check the timestamp hidden inside a real 24-char hex MongoDB `ObjectId`.",
    ],
  },
  "cv-mongo-crud-1": {
    visualExplanation: {
      title: "MongoDB CRUD Operators at a Glance",
      steps: [
        { label: "Create", detail: "insertOne / insertMany" },
        { label: "Read", detail: "find / findOne + $gt/$in" },
        { label: "Update", detail: "updateOne + $set/$inc" },
        { label: "Delete", detail: "deleteOne / deleteMany" },
      ],
    },
    howItWorks: [
      "Pass a filter object `{ price: { $gt: 1000 } }` to match documents and a projection `{ name: 1, _id: 0 }` to select fields.",
      "Use atomic update operators (`$set`, `$inc`, `$push`, `$addToSet`, `$pull`) to update safely.",
      "Always test destructive filters with `find()` before executing `deleteMany()`!",
    ],
    commonMistakes: [
      "Using `$push` when you actually wanted `$addToSet` (causes duplicate array values).",
      "Running `deleteMany({})` accidentally with an empty or typo'd filter.",
      "Returning sensitive fields like `password` because you forgot `{ password: 0 }` projection.",
    ],
    practiceTasks: [
      "Write MongoDB queries for: products over ₹1000, stock < 10 OR inactive, and increment stock by 5.",
      "Add `'sale'` to `tags` without duplicates using `$addToSet`.",
      "Return top 5 most expensive active products showing only `name` and `price`.",
    ],
  },
  "cv-mongo-mongoose-2": {
    visualExplanation: {
      title: "Embed vs Reference Decision",
      steps: [
        { label: "Embed", detail: "Small, bounded, read together" },
        { label: "Reference", detail: "Large, unbounded, shared" },
        { label: "populate()", detail: "Fetches refs in Mongoose" },
        { label: ".lean()", detail: "Plain fast JS objects" },
      ],
    },
    howItWorks: [
      "Mongoose validates fields and compiles a `Schema` into a `Model` class for querying.",
      "Embed 1-to-few data read together (e.g., user shipping address). Reference 1-to-many unbounded data (e.g., orders, comments).",
      "`.populate()` runs follow-up queries to swap `ObjectId`s for documents; `.lean()` skips heavy Mongoose wrapper objects for faster reads.",
    ],
    commonMistakes: [
      "Embedding an unbounded `comments` or `logs` array until it hits MongoDB's 16 MB document limit!",
      "Forgetting `{ new: true, runValidators: true }` on `findByIdAndUpdate()`.",
      "Populating huge nested relations blindly instead of selecting only needed fields.",
    ],
    practiceTasks: [
      "Write a Mongoose `Product` schema with `name`, `price` (min 0), `stock` (default 0), and `timestamps: true`.",
      "Explain `$lookup` vs Mongoose `.populate()` in 2 sentences.",
      "Inspect `backend/models/CourseTopic.js` in CodeVerse to see real referencing.",
    ],
  },
  "cv-mongo-perf-3": {
    visualExplanation: {
      title: "Aggregation Pipeline Flow",
      steps: [
        { label: "$match", detail: "Filter early (shrink data)" },
        { label: "$group", detail: "Sum, count & average" },
        { label: "$lookup", detail: "Join another collection" },
        { label: "$sort / $limit", detail: "Order & cap top results" },
      ],
    },
    howItWorks: [
      "Documents flow stage by stage through the aggregation array — each stage shapes input for the next.",
      "Always inspect slow queries with `.explain(\"executionStats\")`: turn `COLLSCAN` (full scan) into `IXSCAN` (index scan).",
      "Follow the **ESR rule** for compound indexes: Equality → Sort → Range.",
      "Use multi-document transactions on Replica Sets only when multiple documents must succeed/fail together.",
    ],
    commonMistakes: [
      "Putting `$lookup` or `$group` *before* `$match` (processes way too many unnecessary rows!).",
      "Adding indexes to every single field (wastes RAM and slows down inserts/updates).",
      "Using huge `skip(50000)` offsets instead of cursor-based pagination.",
    ],
    practiceTasks: [
      "Write an aggregation pipeline that finds the top 5 customers by total spend on `paid` orders.",
      "Run a query plan check with `.explain(\"executionStats\")` on any local collection.",
      "Explain Replication (High Availability) vs Sharding (Horizontal Scaling) aloud.",
    ],
  },

  // ─── 10. MySQL & SQL ──────────────────────────────────────────────────────
  "cv-sql-basics-1": {
    visualExplanation: {
      title: "Relational Table Linking",
      steps: [
        { label: "departments", detail: "PK: id (unique)" },
        { label: "1 → Many", detail: "One dept, many staff" },
        { label: "employees", detail: "FK: department_id" },
        { label: "Constraint", detail: "Blocks invalid links" },
      ],
    },
    howItWorks: [
      "Data lives in strict typed tables (rows & columns) enforced by the database itself.",
      "Primary Key (`PRIMARY KEY`) uniquely identifies every row and cannot be `NULL`.",
      "Foreign Key (`FOREIGN KEY`) guarantees every child row points to a real parent row.",
      "`NOT NULL` and `UNIQUE` prevent missing or duplicate critical fields like user emails.",
    ],
    commonMistakes: [
      "Using `FLOAT` instead of `DECIMAL(10, 2)` for prices or salaries (causes rounding bugs!).",
      "Checking `WHERE department_id = NULL` instead of `WHERE department_id IS NULL`.",
      "Confusing `PRIMARY KEY` (1 per table, never NULL) with `UNIQUE` (multiple allowed).",
    ],
    practiceTasks: [
      "Write `CREATE TABLE` statements for `departments` and `employees` with PK & FK.",
      "Design a `student_courses` junction table for a many-to-many relationship.",
      "Explain why `VARCHAR(100)` is usually better than `CHAR(100)` for names.",
    ],
  },
  "cv-sql-crud-1": {
    visualExplanation: {
      title: "Safe SQL CRUD Workflow",
      steps: [
        { label: "SELECT", detail: "Test WHERE condition first" },
        { label: "INSERT", detail: "Always list column names" },
        { label: "UPDATE", detail: "Change only matching rows" },
        { label: "DELETE", detail: "Remove safely with WHERE" },
      ],
    },
    howItWorks: [
      "`SELECT` reads explicit columns; `WHERE` filters rows; `ORDER BY` sorts; `LIMIT` caps result count.",
      "Always run a `SELECT` with your exact `WHERE` clause first before running `UPDATE` or `DELETE`.",
      "In Node.js, use **parameterized queries** (`WHERE email = ?`) so untrusted input can never inject SQL.",
    ],
    commonMistakes: [
      "Running `UPDATE` or `DELETE` without `WHERE` — overwrites or wipes every row in the table!",
      "Concatenating strings into SQL queries (`\"... = '\" + email + \"'\"`) — critical SQL Injection vulnerability!",
      "Using `SELECT *` in production code instead of naming only needed columns.",
    ],
    practiceTasks: [
      "Write parameterized Node.js `mysql2` code for selecting a user by email.",
      "Compare `DELETE`, `TRUNCATE`, and `DROP` in a 3-row table.",
      "Write a query for employees whose name starts with `'A'` and salary is between 30000 and 50000.",
    ],
  },
  "cv-sql-joins-2": {
    visualExplanation: {
      title: "Logical SQL Query Execution Order",
      steps: [
        { label: "1. FROM/JOIN", detail: "Combine source tables" },
        { label: "2. WHERE", detail: "Filter raw rows" },
        { label: "3. GROUP BY", detail: "Create summary buckets" },
        { label: "4. HAVING", detail: "Filter grouped totals" },
        { label: "5. SELECT/ORDER", detail: "Shape & sort output" },
      ],
    },
    howItWorks: [
      "`INNER JOIN` keeps only matching rows from both tables; `LEFT JOIN` keeps every left row even with no match (`NULL`).",
      "`WHERE` runs *before* grouping, so it filters raw rows. `HAVING` runs *after* `GROUP BY`, so it filters aggregates like `COUNT(*) > 3`.",
      "Subqueries and `EXISTS` handle nested lookups; CTEs (`WITH`) make complex queries easy to read.",
    ],
    commonMistakes: [
      "Trying to write `WHERE COUNT(*) > 2` — aggregates belong in `HAVING`, not `WHERE`!",
      "Forgetting `ON` condition in a JOIN (creates a giant Cartesian product).",
      "Using `INNER JOIN` when you also needed unmatched rows (use `LEFT JOIN ... WHERE right.id IS NULL`).",
    ],
    practiceTasks: [
      "Write a query showing every department including ones with 0 employees (`LEFT JOIN`).",
      "Find duplicate email addresses using `GROUP BY email HAVING COUNT(*) > 1`.",
      "Trace the difference between `UNION` (deduplicates) and `UNION ALL` (keeps all, faster).",
    ],
  },
  "cv-sql-advanced-3": {
    visualExplanation: {
      title: "ACID Transaction Safety",
      steps: [
        { label: "BEGIN", detail: "Start grouped steps" },
        { label: "Step 1 & 2", detail: "Debit A, Credit B" },
        { label: "COMMIT", detail: "Save all permanently" },
        { label: "ROLLBACK", detail: "Undo all on any error" },
      ],
    },
    howItWorks: [
      "Normalization (`1NF` atomic cells → `2NF` no partial dependency → `3NF` no transitive dependency) eliminates duplicate anomalies.",
      "B-Tree indexes speed `WHERE`, `JOIN`, and `ORDER BY` — inspect with `EXPLAIN`.",
      "Transactions enforce **ACID** so multi-step money/inventory updates never leave half-finished state.",
    ],
    commonMistakes: [
      "Over-normalizing read-heavy analytics reports instead of indexing or selectively denormalizing.",
      "Forgetting `ROLLBACK` inside a `catch` block when a transaction step fails.",
      "Using `LIMIT 1 OFFSET 1` for 2nd highest salary when two employees tie for highest (use `DENSE_RANK()` or `MAX < MAX`).",
    ],
    practiceTasks: [
      "Solve '2nd highest distinct salary' two ways: subquery and `DENSE_RANK()`.",
      "Write a `START TRANSACTION` bank transfer query with a `ROLLBACK` note.",
      "Explain 1NF, 2NF, and 3NF with one simple table example each.",
    ],
  },

  // ─── 11. Full Stack / MERN ────────────────────────────────────────────────
  "cv-mern-intro-1": {
    visualExplanation: {
      title: "End-to-End MERN Data Flow",
      steps: [
        { label: "React UI", detail: "User submits form" },
        { label: "Axios / Fetch", detail: "Sends HTTPS + JSON" },
        { label: "Node + Express", detail: "Validates & runs rules" },
        { label: "MongoDB", detail: "Reads / writes documents" },
      ],
    },
    howItWorks: [
      "Every API-driven screen manages 4 clear UI states: **loading, success, empty, and error**.",
      "React sends JSON over HTTP to Express using `VITE_API_URL`.",
      "Express parses, validates, checks auth/RBAC, calls service logic, and queries MongoDB via Mongoose.",
      "Response JSON returns to React, which updates state and re-renders smoothly.",
    ],
    commonMistakes: [
      "Hardcoding `http://localhost:5000` instead of reading `import.meta.env.VITE_API_URL`.",
      "Forgetting loading/error/empty states or allowing users to double-click Submit twice.",
      "Validating only in React while leaving Express endpoints wide open.",
    ],
    practiceTasks: [
      "Trace one click inside CodeVerse (e.g., marking a question prepared) from React → Express → MongoDB → UI.",
      "Add all 4 UI states (loading, success, empty, error) to a simple fetch component.",
      "List why 3 validation layers (frontend, backend, DB) each serve a different purpose.",
    ],
  },
  "cv-mern-auth-2": {
    visualExplanation: {
      title: "Full-Stack JWT + RBAC Auth Flow",
      steps: [
        { label: "POST /login", detail: "bcrypt.compare password" },
        { label: "HttpOnly Cookie", detail: "Server issues signed JWT" },
        { label: "authMiddleware", detail: "401 if missing/invalid" },
        { label: "authorize(role)", detail: "403 if wrong role" },
      ],
    },
    howItWorks: [
      "Signup hashes passwords with bcrypt/argon2 — plain text passwords are never stored.",
      "Login verifies password and sends a signed token via `HttpOnly` cookie.",
      "React `<ProtectedRoute />` improves UX by redirecting logged-out users to `/login`.",
      "Express middleware enforces real security (both role checks and record ownership checks!).",
    ],
    commonMistakes: [
      "Assuming a React `<ProtectedRoute />` alone protects admin APIs.",
      "Forgetting to check **record ownership** (User A editing User B's document by changing the ID in the URL!).",
      "Storing plain-text passwords or using weak hashing like MD5/SHA256 instead of bcrypt/argon2.",
    ],
    practiceTasks: [
      "Trace what HTTP status code should return for: no token (`401`), wrong role (`403`), bad ID (`400`/`404`).",
      "Verify `backend/services/auth.service.js` forces `role: 'user'` on registration.",
      "Explain why `HttpOnly` cookies protect tokens against XSS JavaScript theft.",
    ],
  },
  "cv-mern-features-2": {
    visualExplanation: {
      title: "Production List & Upload Flow",
      steps: [
        { label: "Debounce 250ms", detail: "Wait for user pause" },
        { label: "Query Params", detail: "?page=1&limit=20&search=" },
        { label: "Indexed Query", detail: "Cap limit & allow-list sort" },
        { label: "Cloud Upload", detail: "Save S3 URL in MongoDB" },
      ],
    },
    howItWorks: [
      "React debounces typing so you don't fire an API call on every single keystroke.",
      "Express sanitizes query parameters, caps `limit` (e.g., max 100), and allow-lists sortable fields.",
      "MongoDB returns just one page plus total count (or cursor for infinite scrolling).",
      "Images go to Cloudinary/S3 with strict size/type validation; MongoDB saves only the URL string.",
    ],
    commonMistakes: [
      "Passing raw `req.query` directly into `Model.find(req.query)` (NoSQL operator injection risk!).",
      "Letting a client request `?limit=1000000` and crashing your server memory.",
      "Saving raw Base64 image blobs inside `localStorage` or MongoDB documents.",
    ],
    practiceTasks: [
      "Calculate `skip` for page 3 with limit 10 (`(3 - 1) * 10 = 20`).",
      "Write a reusable `useDebounce` hook and test typing quickly.",
      "List 3 benefits of cursor pagination over offset `skip/limit` for infinite feeds.",
    ],
  },
  "cv-mern-prod-3": {
    visualExplanation: {
      title: "Production MERN Cloud Architecture",
      steps: [
        { label: "CDN / Static", detail: "React Vite build" },
        { label: "LB + HTTPS", detail: "TLS termination" },
        { label: "Stateless API", detail: "Docker Node pods" },
        { label: "Redis + Atlas", detail: "Cache + Replica Set DB" },
        { label: "S3 + Monitoring", detail: "Media + Logs + Sentry" },
      ],
    },
    howItWorks: [
      "Keep Express servers **stateless** so you can run 2, 5, or 20 containers horizontally behind a load balancer.",
      "Store shared cache/rate limits in Redis and media files in object storage (S3/Cloudinary).",
      "Run automated CI checks (lint, typecheck, tests, build) before shipping immutable Docker images.",
      "Add health/readiness endpoints (`/api/v1/health`), structured logs with request IDs, and tested DB backups.",
    ],
    commonMistakes: [
      "Storing active sessions or uploaded images inside local container memory/disk.",
      "Deploying without HTTPS, rate limiting, backups, or health check alerts.",
      "Exposing full database stack traces to users when a 500 error occurs.",
    ],
    practiceTasks: [
      "Inspect CodeVerse's `docker-compose.yml` and draw its 3 connected containers.",
      "Explain why horizontal scaling beats simply buying a bigger single server.",
      "List 6 items from the PDF Production Readiness Checklist.",
    ],
  },

  // ─── 12. Git & Deployment ─────────────────────────────────────────────────
  "cv-git-basics-1": {
    visualExplanation: {
      title: "The 3 Git Areas",
      steps: [
        { label: "Working Dir", detail: "Files you edit" },
        { label: "git add → Stage", detail: "Picked for snapshot" },
        { label: "git commit → Local", detail: "Saved history point" },
        { label: "git push → GitHub", detail: "Shared with team" },
      ],
    },
    howItWorks: [
      "Git saves full version checkpoints locally — you can commit offline and inspect history anytime.",
      "GitHub hosts remote Git repositories so teams collaborate through Pull Requests and CI/CD.",
      "Use clear, focused commit messages describing *why* the change was made.",
    ],
    commonMistakes: [
      "Committing `.env` secrets or `node_modules/` into Git history.",
      "Using `git add .` blindly without checking `git status` and `git diff` first.",
      "Thinking `git fetch` merges code automatically (`fetch` downloads; `pull` downloads + merges).",
    ],
    practiceTasks: [
      "Run `git status` and `git log --oneline -5` inside your CodeVerse repository.",
      "Verify `.env` and `node_modules` are listed inside `.gitignore`.",
      "Explain `git reset` vs `git revert` in one line each.",
    ],
  },
  "cv-git-branch-2": {
    visualExplanation: {
      title: "Clean Team PR & Conflict Workflow",
      steps: [
        { label: "New Branch", detail: "git switch -c feat/..." },
        { label: "Small Commits", detail: "Focused logical changes" },
        { label: "Pull Request", detail: "CI checks + team review" },
        { label: "Merge Safely", detail: "Resolve conflicts cleanly" },
      ],
    },
    howItWorks: [
      "Create a branch for every focused feature or bug fix so `main` stays deployable.",
      "When two branches edit the same lines differently, Git pauses merge and inserts `<<<<<<<` / `=======` / `>>>>>>>` markers.",
      "Keep the right combined code, delete the markers, run build/tests, then stage and commit.",
    ],
    commonMistakes: [
      "Working directly on `main` and breaking production code for everyone.",
      "Leaving `<<<<<<< HEAD` markers inside a committed file!",
      "Running `git push --force` on shared branches (`main` / `develop`).",
    ],
    practiceTasks: [
      "Practice creating a test branch, making a change, and switching back to `main`.",
      "Explain the difference between `git merge` and `git rebase`.",
      "Keep your PRs small and focused — note why reviewers catch more bugs in 150-line PRs than 2,000-line PRs.",
    ],
  },
  "cv-git-env-deploy-2": {
    visualExplanation: {
      title: "Safe Environment Configuration",
      steps: [
        { label: ".env.example", detail: "Commit keys only (no values)" },
        { label: "Local .env", detail: "Ignored by Git" },
        { label: "Host Secrets", detail: "Vercel / Render dashboard" },
        { label: "Fail-Fast Boot", detail: "Validate on server start" },
      ],
    },
    howItWorks: [
      "Different environments (Dev, Staging, Prod) use separate databases, URLs, and keys.",
      "Vite embeds only `VITE_*` variables into the public browser bundle — keep secrets strictly on the backend!",
      "Configure SPA rewrite (`try_files $uri /index.html` in Nginx) so refreshing `/dashboard/interviews` never returns 404.",
    ],
    commonMistakes: [
      "Putting database passwords or private AI API keys into `VITE_*` frontend variables.",
      "Pushing `.env` to a public GitHub repo (rotate compromised keys immediately!).",
      "Forgetting SPA fallback routing on deployed React apps (refreshing deep URLs gives 404).",
    ],
    practiceTasks: [
      "Compare `frontend/.env.example` and `backend/.env.example` in CodeVerse.",
      "Check `frontend/nginx.conf` to see how SPA routes avoid 404 on refresh.",
      "Explain the debugging steps when a deployed React app shows a CORS error.",
    ],
  },
  "cv-git-cicd-3": {
    visualExplanation: {
      title: "Automated CI/CD Pipeline",
      steps: [
        { label: "PR Opened", detail: "Triggers GitHub Actions" },
        { label: "CI Verify", detail: "npm ci → lint → tsc → build" },
        { label: "Docker Build", detail: "Tag with commit SHA" },
        { label: "Deploy + Health", detail: "Check /health & rollback" },
      ],
    },
    howItWorks: [
      "Continuous Integration runs automated checks on every PR so broken code never merges.",
      "Continuous Deployment ships passing builds to staging/production with minimal human error.",
      "Tagging artifacts with commit SHA makes rolling back to the previous working release instant.",
    ],
    commonMistakes: [
      "Using `npm install` instead of `npm ci` in CI (non-reproducible installs).",
      "Skipping tests and type checks before auto-deploying to production.",
      "Deploying database schema deletions before old app containers stop running.",
    ],
    practiceTasks: [
      "Open `.github/workflows/ci.yml` in CodeVerse and trace each step.",
      "Compare Blue-Green deployment vs Canary rollout in 2 sentences.",
      "Write down what you would check first if a fresh deploy fails `/api/v1/health`.",
    ],
  },

  // ─── 13. DSA & Coding ─────────────────────────────────────────────────────
  "cv-dsa-basics-1": {
    visualExplanation: {
      title: "4-Step Interview Coding Method",
      steps: [
        { label: "1. Clarify", detail: "Ask edge cases & limits" },
        { label: "2. Brute Force", detail: "Simple working idea first" },
        { label: "3. Optimize", detail: "Map / Two Pointers" },
        { label: "4. Dry Run", detail: "Trace line-by-line aloud" },
      ],
    },
    howItWorks: [
      "Never jump straight into typing — restate the problem and confirm empty/duplicate/negative edge cases.",
      "Pick the matching pattern: Frequency Counter (`Map`/Object), Two Pointers (palindrome/reverse), or Single Pass Scan (max/second max).",
      "Walk through a small example manually after writing code to prove there are no off-by-one bugs.",
    ],
    commonMistakes: [
      "Staying silent for 10 minutes instead of thinking aloud clearly with the interviewer.",
      "Forgetting edge cases like empty string `\"\"`, single element `[5]`, or all duplicates `[2, 2, 2]`.",
      "Jumping to clever one-liners that are hard to debug.",
    ],
    practiceTasks: [
      "Solve **Reverse a String** and **Valid Palindrome** in the **JS Playground** tab.",
      "Write a function that counts character frequency in `\"codeverse\"` using a `Map`.",
      "Find the second-largest **distinct** number in `[10, 10, 8, 5]`.",
    ],
  },
  "cv-dsa-search-sort-2": {
    visualExplanation: {
      title: "Binary Search Halving Power",
      steps: [
        { label: "Sorted Array", detail: "[1, 3, 5, 7, 9, 12, 15]" },
        { label: "Check Mid", detail: "Compare target vs mid" },
        { label: "Discard Half", detail: "Move l or r pointer" },
        { label: "O(log n)", detail: "1M items → ~20 steps!" },
      ],
    },
    howItWorks: [
      "Linear Search scans every element from left to right — `O(n)` time, works anywhere.",
      "Binary Search checks the middle of a **sorted** array and eliminates half the remaining items each step — `O(log n)`.",
      "Merge Sort guarantees `O(n log n)` stability; Quick Sort averages `O(n log n)` in place.",
    ],
    commonMistakes: [
      "Running Binary Search on an **unsorted** array!",
      "Infinite loops from writing `l = mid` / `r = mid` instead of `l = mid + 1` / `r = mid - 1`.",
      "Using `while (l < r)` instead of `while (l <= r)` and skipping the final single element.",
    ],
    practiceTasks: [
      "Run **Binary Search** in the **JS Playground** and test finding the first, last, and missing elements.",
      "Count how many steps Binary Search needs for 1,000 sorted items (hint: `2^10 = 1024`).",
      "Explain why `mid = l + Math.floor((r - l) / 2)` prevents integer overflow in typed languages.",
    ],
  },
  "cv-dsa-ds-2": {
    visualExplanation: {
      title: "Stack (LIFO) vs Queue (FIFO)",
      steps: [
        { label: "Stack (LIFO)", detail: "Plates: push/pop top" },
        { label: "Queue (FIFO)", detail: "Line: enqueue back, front out" },
        { label: "Recursion", detail: "Uses hidden Call Stack" },
        { label: "Linked List", detail: "node → next → next → null" },
      ],
    },
    howItWorks: [
      "A Stack removes the most recently added item (matching brackets, undo button, JS Call Stack).",
      "A Queue removes the earliest added item (task queues, BFS traversal).",
      "Recursion calls itself on a smaller input until hitting its **base case**; Linked Lists chain nodes with pointers.",
    ],
    commonMistakes: [
      "Writing a recursive function with no reachable base case → `Maximum call stack size exceeded`!",
      "Using `array.shift()` inside huge queues (`O(n)` per pop because every element shifts left!).",
      "Losing the `next` reference while reversing a Linked List (save `const next = curr.next` first!).",
    ],
    practiceTasks: [
      "Run **Valid Parentheses** and **Deep Flatten Array** in the **JS Playground**.",
      "Use the **Linked List Visualizer** inside Learning Tracker.",
      "Dry-run reversing `1 → 2 → 3 → null` step by step on paper.",
    ],
  },
  "cv-dsa-bigo-3": {
    visualExplanation: {
      title: "Big-O Growth Speed (Fastest → Slowest)",
      steps: [
        { label: "O(1)", detail: "Hash map lookup" },
        { label: "O(log n)", detail: "Binary search" },
        { label: "O(n)", detail: "Single loop" },
        { label: "O(n log n)", detail: "Merge / Quick sort" },
        { label: "O(n²)", detail: "Nested loops (slow!)" },
      ],
    },
    howItWorks: [
      "Big-O ignores small constants and measures how runtime/memory **grows** as input `n` becomes huge.",
      "Replacing a nested loop (`O(n²)`) with a `Map` or `Set` trades `O(n)` memory for `O(n)` speed.",
      "Sliding Window solves contiguous subarray/substring tasks in one pass without nested loops.",
    ],
    commonMistakes: [
      "Writing `O(2n)` instead of simplifying constants to `O(n)`.",
      "Analyzing only Time Complexity and forgetting extra Space Complexity (like recursion stack or new arrays).",
      "Using `arr.includes()` inside a `for` loop and accidentally creating hidden `O(n²)` code!",
    ],
    practiceTasks: [
      "Solve **Two Sum** in the **JS Playground** and trace `seen` Map contents on each iteration.",
      "Spot the hidden `O(n²)` inside `for (x of arr) if (other.includes(x))` and fix it with a `Set`.",
      "Classify 5 snippets you wrote earlier by their Time and Space Big-O.",
    ],
  },

  // ─── 14. HR & Real Interview Prep ─────────────────────────────────────────
  "cv-hr-intro-1": {
    visualExplanation: {
      title: "60–90 Second Self-Intro Framework",
      steps: [
        { label: "Present", detail: "Who you are & core stack" },
        { label: "Past", detail: "Key project & ownership" },
        { label: "Challenge", detail: "1 real problem solved" },
        { label: "Future", detail: "Why this role excites you" },
      ],
    },
    howItWorks: [
      "Start calm and clear: name, role focus (Full Stack / MERN), and top 4–5 skills.",
      "Highlight 1–2 genuine projects explaining the problem, your exact code contribution, and impact.",
      "Close by connecting your learning attitude and strengths to the team's role.",
    ],
    commonMistakes: [
      "Reading your entire resume word-for-word for 5+ minutes.",
      "Claiming you built features you can't explain line-by-line during follow-ups.",
      "Starting with unrelated childhood history instead of relevant skills/projects.",
    ],
    practiceTasks: [
      "Customize the **Self-Introduction Template** inside the Workbook Study Guide tab.",
      "Record yourself giving your 60-second intro and listen back once.",
      "Write 1 hard bug you solved in CodeVerse using: Problem → Cause → Fix → Result.",
    ],
  },
  "cv-hr-strengths-1": {
    visualExplanation: {
      title: "Credible Strength & Weakness Formula",
      steps: [
        { label: "Strength", detail: "Skill relevant to job" },
        { label: "Proof", detail: "1 short real example" },
        { label: "Weakness", detail: "Real, fixable growth area" },
        { label: "Action", detail: "What you do today to improve" },
      ],
    },
    howItWorks: [
      "Match 2–3 real strengths directly to what the job description values (problem solving, ownership, communication).",
      "Share a genuine growth area honestly — then immediately prove how you actively improve it.",
      "Self-awareness + coachability signals strong team fit.",
    ],
    commonMistakes: [
      "Giving fake clichés like 'I'm a perfectionist' or 'I work too hard'.",
      "Saying 'I have no weaknesses' (sounds defensive and unrealistic).",
      "Listing strengths without a single brief example proving them.",
    ],
    practiceTasks: [
      "Write 2 real strengths + 1 tiny example for each.",
      "Write 1 honest weakness + the exact habit you now practice to improve it.",
      "Match 3 skills from a real MERN job post to your portfolio projects.",
    ],
  },
  "cv-hr-switch-2": {
    visualExplanation: {
      title: "Positive Career-Move Framing",
      steps: [
        { label: "Appreciate", detail: "What you learned so far" },
        { label: "Own Work", detail: "Features + outcomes" },
        { label: "Next Step", detail: "Scale & growth goals" },
        { label: "Role Fit", detail: "Why this team matches" },
      ],
    },
    howItWorks: [
      "Focus strictly on what you are moving **toward** (bigger engineering scale, TypeScript, mentorship, product ownership).",
      "Describe current responsibilities using active ownership verbs (`Built`, `Optimized`, `Fixed`, `Automated`) plus impact.",
    ],
    commonMistakes: [
      "Badmouthing your current manager, salary, or coworkers.",
      "Listing only vague duties ('worked on frontend') instead of owned features and results.",
      "Sounding unsure about what kind of role you actually want next.",
    ],
    practiceTasks: [
      "Write 3 bullet points describing your current/project work using Action + Tech + Result.",
      "Practice answering 'Why are you looking for a change?' in 2 calm, positive sentences.",
      "Prepare 1 proud achievement story using the STAR method (Situation, Task, Action, Result).",
    ],
  },
  "cv-hr-salary-3": {
    visualExplanation: {
      title: "Professional Offer & Availability Talk",
      steps: [
        { label: "Research", detail: "Check market salary range" },
        { label: "Flexible Range", detail: "Share ₹X–₹Y + total value" },
        { label: "Notice Period", detail: "State exact days honestly" },
        { label: "Ask Back", detail: "2 smart team questions" },
      ],
    },
    howItWorks: [
      "Benchmark salaries for your city, experience, and stack before the HR call.",
      "Give a realistic range and emphasize excitement for the role and complete compensation package.",
      "Be transparent about official notice period and whether early handover/buyout is possible.",
    ],
    commonMistakes: [
      "Saying 'Pay me whatever you want' (signals weak preparation and hurts offers).",
      "Giving a fake notice period and struggling to join later.",
      "Saying 'No questions' when asked if you have questions for the interviewer.",
    ],
    practiceTasks: [
      "Research typical MERN developer salary ranges for your exact experience level.",
      "Write down 2 thoughtful questions to ask engineering managers at the end of interviews.",
      "Confirm your exact earliest joining date before your next HR call.",
    ],
  },
};
