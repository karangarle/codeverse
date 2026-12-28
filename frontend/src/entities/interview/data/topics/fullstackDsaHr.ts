import type { StructuredInterviewQuestion } from "../../model/types";

export const fullstackDsaHrQuestions: StructuredInterviewQuestion[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 11. Full Stack / MERN Development
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-mern-intro-1",
    roadmapId: "fullstack-mern",
    category: "Full Stack / MERN Development",
    subtopic: "What is MERN Stack?",
    question: "What is the MERN Stack and how do Frontend and Backend communicate?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "MERN stands for **MongoDB** (Database), **Express.js** (Backend framework), **React.js** (Frontend UI), and **Node.js** (Server runtime). The React frontend sends HTTP requests (`fetch`/`axios`) with JSON to Express API endpoints, which validate the request, query MongoDB via Mongoose, and return JSON responses to update React state.",
    gujaratiExplanation:
      "MERN એટલે **MongoDB, Express.js, React.js અને Node.js**. React `fetch`/`axios` થી Express API ને request મોકલે છે, Express MongoDB માંથી data લાવીને JSON response પાછો આપે છે અને React UI update કરે છે.",
    realLifeExample:
      "Ordering food on a delivery app: React is the menu app on your phone, Express/Node is the restaurant order system, and MongoDB is the pantry/recipe ledger.",
    interviewAnswer:
      "MERN enables full-stack JavaScript/TypeScript across client, server, and JSON-like database documents. Communication flows over REST APIs (HTTP/HTTPS + JSON), configured with CORS, authentication headers/cookies, consistent response envelopes, and clear HTTP status codes.",
    followUpQuestions: [
      "Why is CORS needed between `localhost:5173` and `localhost:5000`?",
      "What are the pros and cons of using JavaScript across the entire stack?",
      "Where should API base URLs be configured on the frontend?",
    ],
    practicalExample:
      "Frontend Axios call to Express backend:\n```typescript\nimport axios from \"axios\";\nexport const api = axios.create({\n  baseURL: import.meta.env.VITE_API_URL,\n  withCredentials: true,\n});\nconst { data } = await api.get(\"/courses\");\n```",
    quiz: {
      question: "Which layer in the MERN stack stores persistent application data?",
      options: ["React.js", "MongoDB", "Express.js"],
      correctIndex: 1,
      explanation: "MongoDB is the NoSQL database that persists documents on disk.",
    },
    answer:
      "MERN uses MongoDB, Express, React, and Node. React communicates with Express REST APIs via HTTP/JSON (`fetch`/`axios`), and Express queries MongoDB via Mongoose.",
  },
  {
    _id: "cv-mern-auth-2",
    roadmapId: "fullstack-mern",
    category: "Full Stack / MERN Development",
    subtopic: "Role-Based Access Control",
    question: "Explain End-to-End Authentication Flow (JWT) and Role-Based Access Control (RBAC) in MERN.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "1) User submits login form → 2) Backend checks email & `bcrypt.compare(password)` → 3) Server signs a JWT and sends it (ideally in an `HttpOnly` cookie) → 4) Subsequent requests carry the token → 5) `authMiddleware` verifies it and attaches `req.user` → 6) `authorize('admin')` middleware checks role permissions (RBAC). On React, protected routes gate pages — *but backend checks are the real security*.",
    gujaratiExplanation:
      "Login વખતે server password (`bcrypt`) check કરીને JWT આપે છે. દરેક protected API પર `authMiddleware` token ચકાસે છે અને `authorize(role)` RBAC permission check કરે છે. યાદ રાખો: frontend hiding ફક્ત UX છે, સાચી security backend પર થાય છે.",
    realLifeExample:
      "Hiding the \"Delete All\" button on React is like putting a sticker on a door. Backend RBAC middleware is the actual locked metal door that checks your keycard.",
    interviewAnswer:
      "Passwords are salted/hashed with bcrypt/argon2 on signup. Login issues a short-lived JWT access token (and optional rotating refresh token in `HttpOnly` cookies). Express protects routes via `verifyAuth` (401) and `authorize(...roles)` (403). React handles redirects and UI gating, plus automatic silent refresh via Axios interceptors.",
    followUpQuestions: [
      "What happens when an access token expires while a user is filling a form?",
      "Why is hiding buttons on the frontend NOT real authorization?",
      "How do Axios response interceptors automate token refresh?",
    ],
    practicalExample:
      "Protected Express route with JWT + RBAC:\n```javascript\nrouter.delete(\n  \"/users/:id\",\n  authMiddleware,\n  authorize(\"admin\"),\n  deleteUser\n);\n```",
    quiz: {
      question: "Where MUST Role-Based Access Control (RBAC) always be enforced for real security?",
      options: ["Only in React CSS", "On the Backend server API", "Inside browser bookmarks"],
      correctIndex: 1,
      explanation: "Users can bypass frontend checks using DevTools or Postman — only backend enforcement is secure.",
    },
    answer:
      "Hash passwords with bcrypt, issue JWTs via `HttpOnly` cookies, verify on backend with `authMiddleware` (401) and `authorize(roles)` (403), and use React protected routes for UX.",
  },
  {
    _id: "cv-mern-features-2",
    roadmapId: "fullstack-mern",
    category: "Full Stack / MERN Development",
    subtopic: "Pagination",
    question: "How do you implement Pagination, Search, Filtering, and Image Upload cleanly in MERN?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Never fetch 10,000 records at once! Pass `?page=1&limit=20&search=react&level=easy` from React to Express. Express applies indexed MongoDB filters, sorts, skips/limits (or cursor `_id > lastId`), and returns `{ data, page, totalPages, hasMore }`. For images, upload via `multer` to **Cloudinary/S3** (or presigned URLs) and store *only the URL string* in MongoDB.",
    gujaratiExplanation:
      "એકસાથે બધો data ન મંગાવો! Query params (`?page=1&limit=20&search=react`) વાપરીને backend પર pagination અને filtering કરો. React search input ને **debounce** કરો. Image upload માટે Cloudinary/S3 વાપરીને ફક્ત તેનું URL MongoDB માં store કરો.",
    realLifeExample:
      "Google Search shows 10 results per page instead of dumping 1 million links at once — fast for the server and effortless for your eyes.",
    interviewAnswer:
      "I debounce search inputs (300ms) on React, abort stale requests (`AbortController`), and pass query params to Express. On the backend, I sanitize inputs, use indexed filters (MongoDB text/Atlas Search over unindexed leading-wildcard regex), apply offset pagination for small tables or cursor pagination for infinite feeds, and offload image storage to S3/Cloudinary via presigned URLs or Multer memory storage.",
    followUpQuestions: [
      "What is the advantage of Cursor-based pagination over Offset (`skip/limit`) pagination?",
      "Why should you debounce search API calls in React?",
      "Why shouldn't you store raw images inside MongoDB documents?",
    ],
    practicalExample:
      "Express offset pagination endpoint:\n```javascript\nconst page = Math.max(1, Number(req.query.page) || 1);\nconst limit = Math.min(50, Number(req.query.limit) || 10);\nconst [items, total] = await Promise.all([\n  Course.find(filter).skip((page - 1) * limit).limit(limit).lean(),\n  Course.countDocuments(filter),\n]);\nres.json({ items, page, totalPages: Math.ceil(total / limit) });\n```",
    quiz: {
      question: "What should normally be stored in MongoDB when a user uploads a profile photo?",
      options: [
        "The raw 10MB image bytes inside the User document",
        "The uploaded image URL / object key from S3 or Cloudinary",
        "The user's local C:\\Users path",
      ],
      correctIndex: 1,
      explanation: "Cloud object storage/CDNs handle images cheaply and fast; MongoDB stores only the URL/metadata.",
    },
    answer:
      "Debounce search + abort stale requests, use query-driven indexed filtering with offset/cursor pagination, and upload images to S3/Cloudinary storing only URLs in MongoDB.",
  },
  {
    _id: "cv-mern-prod-3",
    roadmapId: "fullstack-mern",
    category: "Full Stack / MERN Development",
    subtopic: "Production Architecture",
    question: "How would you design a production-level MERN application?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "A production MERN app separates **Frontend** (Vercel/Netlify/CDN), **Stateless API** (Dockerized Node/Express behind a load balancer), **Database** (MongoDB Atlas Replica Set with indexes & backups), **Cache** (Redis for sessions/rate-limits/hot data), **Storage** (S3/Cloudinary), and **Observability** (structured logging, Sentry, health checks).",
    gujaratiExplanation:
      "Production MERN architecture માં Frontend CDN (Vercel/Cloudflare) પર, Stateless Node API Load Balancer પાછળ (Docker/Cloud), Database MongoDB Atlas Replica Set પર, Caching/Rate Limit Redis માં, અને Error Monitoring Sentry/Logs થી થાય છે.",
    realLifeExample:
      "A small street stall has one person cooking, billing, and delivering. A production restaurant has a dedicated reception (CDN/LB), specialized chefs (stateless API replicas), a cold storage room (Redis), an organized warehouse (MongoDB Replica Set), and CCTV alerts (Sentry/Metrics).",
    interviewAnswer:
      "Key pillars: (1) Modular backend layers (Routes → Controllers → Services → Repositories + Zod validation + global error handler); (2) Security (HTTPS, Helmet, strict CORS, dual-token auth, rate limits, secret manager); (3) Reliability (stateless horizontal scaling, MongoDB Atlas replica set, Redis caching, health/readiness probes, graceful shutdown); (4) Observability (Pino/Winston JSON logs with request IDs, Sentry, uptime alerts); (5) Automated CI/CD (lint, typecheck, tests, staging, prod).",
    followUpQuestions: [
      "Why must API servers remain stateless for horizontal scaling?",
      "Where would you add Redis caching in a MERN app?",
      "What is a correlation/request ID in structured logging?",
    ],
    practicalExample:
      "High-level production request flow:\n```text\nBrowser → CDN (React Static Build)\n        → Load Balancer / HTTPS → Express API Pods (Stateless)\n                                  ├── Redis (Cache / Rate Limit)\n                                  ├── MongoDB Atlas (Replica Set)\n                                  └── S3 / Cloudinary (Media)\n```",
    quiz: {
      question: "Why should a production Express API avoid storing user sessions in local server memory?",
      options: [
        "Memory cannot store strings",
        "Restarts wipe sessions and multiple server replicas won't share them",
        "MongoDB blocks memory access",
      ],
      correctIndex: 1,
      explanation: "Shared stores like Redis or stateless signed tokens keep horizontal scaling reliable.",
    },
    answer:
      "CDN frontend + stateless containerized APIs + Redis cache + MongoDB Atlas replica set + object storage + layered security, CI/CD, structured logging, and monitoring.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 12. Git, GitHub and Deployment
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-git-basics-1",
    roadmapId: "git-deployment",
    category: "Git, GitHub and Deployment",
    subtopic: "Git vs GitHub",
    question: "What is Git, Git vs GitHub, and essential everyday Git Commands?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**Git** is a distributed version control tool running locally on your computer that tracks code history and commits. **GitHub** is a cloud platform that hosts Git repositories and adds collaboration features (Pull Requests, Issues, Actions CI/CD). Core commands: `init`, `clone`, `status`, `add`, `commit`, `push`, `pull`, `log`.",
    gujaratiExplanation:
      "**Git** તમારા કમ્પ્યુટર પર ચાલતું version control tool છે જે code ની history સાચવે છે. **GitHub** online cloud platform છે જ્યાં code host થાય છે અને team સાથે Pull Requests થી કામ થાય છે.",
    realLifeExample:
      "Git is the \"Save Game\" checkpoint system on your PC. GitHub is the cloud backup where your whole team uploads, reviews, and merges their checkpoints.",
    interviewAnswer:
      "Git is a local distributed VCS tracking snapshots across Working Directory → Staging Area → Local Repository. GitHub hosts remote Git repos with PR reviews, branch protection, and CI/CD. Mastering `status`, `add`, `commit`, `diff`, `log`, `fetch`, `pull`, `push`, and `.gitignore` is essential.",
    followUpQuestions: [
      "What is the difference between `git fetch` and `git pull`?",
      "What should always go inside `.gitignore` (`node_modules`, `.env`)?",
      "What is the difference between `git reset` and `git revert`?",
    ],
    practicalExample:
      "Daily Git workflow:\n```bash\ngit status\ngit add src/pages/interviews.tsx\ngit commit -m \"feat: add structured interview roadmap\"\ngit push origin feat/interview-roadmap\n```",
    quiz: {
      question: "What does `git fetch` do compared to `git pull`?",
      options: [
        "Deletes local uncommitted files",
        "Downloads remote changes without automatically merging them into your branch",
        "Creates a GitHub account",
      ],
      correctIndex: 1,
      explanation: "`git pull` = `git fetch` + `git merge` (or rebase). `fetch` lets you inspect changes safely first.",
    },
    answer:
      "Git is a local distributed VCS; GitHub hosts remote repos with PRs & CI/CD. Understand the Working Dir → Staging → Commit cycle and `fetch` vs `pull`.",
  },
  {
    _id: "cv-git-branch-2",
    roadmapId: "git-deployment",
    category: "Git, GitHub and Deployment",
    subtopic: "Conflict Resolution",
    question: "Explain Branching, Merging, Pull Requests, and Merge Conflict Resolution.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Branches isolate new features/bugfixes away from `main`. A **Pull Request (PR)** lets teammates review, test, and discuss changes before merging. A **Merge Conflict** happens when two branches edit the *exact same lines* differently — Git marks them (`<<<<<<<`, `=======`, `>>>>>>>`) so you manually choose the right code, stage, and commit.",
    gujaratiExplanation:
      "**Branching** થી `main` code ને નુકસાન પહોંચાડ્યા વગર અલગ feature બનાવી શકાય. **PR** માં team code review કરે છે. બંને branches એક જ line બદલે ત્યારે **Merge Conflict** આવે — યોગ્ય code રાખીને markers હટાવી commit કરો.",
    realLifeExample:
      "Two editors rewriting the same sentence in a book simultaneously — the chief editor reviews both versions and picks/combines the final sentence.",
    interviewAnswer:
      "I keep `main` protected and work on short-lived feature branches (`feat/...`, `fix/...`). Every change goes through a small PR with CI checks and code review. To resolve conflicts, I pull the latest base branch, inspect both sides (`<<<<<<< HEAD` vs incoming), combine logic carefully, run tests/build, and commit the resolved merge.",
    followUpQuestions: [
      "What is the difference between `git merge` and `git rebase`?",
      "What is `git stash` used for?",
      "Why should you never force-push (`--force`) to shared `main`?",
    ],
    practicalExample:
      "Resolving a conflict marker:\n```text\n<<<<<<< HEAD\nconst limit = 20;\n=======\nconst limit = 50;\n>>>>>>> feat/pagination\n```\nKeep the correct code, remove markers, then `git add . && git commit`.",
    quiz: {
      question: "When does a Git merge conflict occur?",
      options: [
        "Whenever you create a new branch",
        "When two branches modify the same lines of a file differently",
        "Every time you run `git status`",
      ],
      correctIndex: 1,
      explanation: "Git auto-merges changes in different areas, but asks humans to resolve overlapping edits.",
    },
    answer:
      "Isolate work on feature branches, merge via reviewed Pull Requests, and resolve conflicts by reconciling `<<<<<<<`/`>>>>>>>` markers, verifying tests, and committing.",
  },
  {
    _id: "cv-git-env-deploy-2",
    roadmapId: "git-deployment",
    category: "Git, GitHub and Deployment",
    subtopic: "Environment Configuration",
    question: "How do Environment Configuration and Deployment work for MERN applications?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Keep different configs per environment (Development, Staging, Production) using **Environment Variables** — never commit `.env` to Git. On Vite/React, only variables prefixed with `VITE_` are exposed to the browser (never put secret API keys there!). Deploy React as static assets (Vercel/Netlify), Node/Express on Render/Railway/AWS, and MongoDB on Atlas.",
    gujaratiExplanation:
      "`.env` ક્યારેય GitHub પર push ન કરો. React/Vite માં `VITE_` prefix વાળા variables browser માં દેખાય છે એટલે તેમાં secret keys ક્યારેય ન રાખો! Hosting dashboard માં Production environment variables set કરો.",
    realLifeExample:
      "Like having separate practice keys for a simulator (Dev) and real vault keys only inside the bank building (Production server).",
    interviewAnswer:
      "Commit a `.env.example` template listing required keys without values. Configure real secrets in your host's secret manager (Vercel, Render, AWS Secrets Manager). Validate required env vars at server startup (fail fast). Note that frontend env vars are bundled into public JS — secrets belong strictly on the backend.",
    followUpQuestions: [
      "Why shouldn't you put a Stripe Secret Key in a `VITE_*` variable?",
      "What is the purpose of a `.env.example` file?",
      "What SPA rewrite rule prevents 404 errors when refreshing `/dashboard` on Netlify/Vercel?",
    ],
    practicalExample:
      "Fail-fast env check on Node server startup:\n```javascript\nconst required = [\"MONGO_URI\", \"JWT_SECRET\", \"CLIENT_URL\"];\nfor (const key of required) {\n  if (!process.env[key]) throw new Error(`Missing env: ${key}`);\n}\n```",
    quiz: {
      question: "Should a private database password or JWT secret ever use the `VITE_` prefix in React?",
      options: [
        "Yes, Vite encrypts it automatically",
        "No — `VITE_` variables are bundled publicly into client JavaScript",
        "Only on Mondays",
      ],
      correctIndex: 1,
      explanation: "Anything bundled for the browser is readable by every visitor in DevTools.",
    },
    answer:
      "Use `.env.example` in Git, set real secrets in hosting dashboards, fail fast on missing backend env vars, and never expose private secrets in `VITE_` frontend variables.",
  },
  {
    _id: "cv-git-cicd-3",
    roadmapId: "git-deployment",
    category: "Git, GitHub and Deployment",
    subtopic: "CI/CD Basics",
    question: "Explain CI/CD Basics and how to automate builds, tests, and safe deployments.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "**CI (Continuous Integration)** automatically runs install → lint → typecheck → tests → build on every Pull Request to catch bugs early. **CD (Continuous Delivery/Deployment)** automatically ships passing builds to Staging/Production using Docker, GitHub Actions, or platform hooks, with health checks and quick rollback capability.",
    gujaratiExplanation:
      "**CI** એટલે દરેક PR પર આપોઆપ lint, test અને build run થવું જેથી તૂટેલો code merge ન થાય. **CD** એટલે pass થયેલો code આપોઆપ Staging કે Production server પર deploy થવો (rollback સુવિધા સાથે).",
    realLifeExample:
      "An automated car factory inspection line: every car is safety-tested before leaving the plant (CI), and approved cars ship automatically to showrooms (CD).",
    interviewAnswer:
      "Using GitHub Actions, I run parallel CI checks on PRs (`npm ci`, ESLint, `tsc --noEmit`, unit/integration tests, production build). On merge to `main`, CD builds an immutable Docker image tagged with the commit SHA, deploys to staging/production with rolling or blue-green cutover, checks `/api/health`, and supports instant rollback to the previous image tag if error rates spike.",
    followUpQuestions: [
      "What is the difference between Blue-Green and Canary deployments?",
      "Why use `npm ci` instead of `npm install` inside CI pipelines?",
      "How do you handle backward-compatible database migrations during zero-downtime deploys?",
    ],
    practicalExample:
      "Minimal GitHub Actions CI workflow (`.github/workflows/ci.yml`):\n```yaml\nname: CI\non: [pull_request]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20 }\n      - run: npm ci && npm run build\n```",
    quiz: {
      question: "Why is `npm ci` preferred over `npm install` in CI/CD pipelines?",
      options: [
        "It skips reading `package-lock.json`",
        "It guarantees clean, reproducible installs strictly matching `package-lock.json`",
        "It automatically deploys to MongoDB",
      ],
      correctIndex: 1,
      explanation: "`npm ci` is faster and fails if lockfile and `package.json` are out of sync.",
    },
    answer:
      "CI verifies every PR (lint, typecheck, test, build) using `npm ci`; CD ships immutable SHA-tagged builds with health checks, progressive rollout, and fast rollbacks.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 13. DSA, Coding and Problem Solving
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-dsa-basics-1",
    roadmapId: "dsa-coding",
    category: "DSA, Coding and Problem Solving",
    subtopic: "Strings",
    question: "How do you approach basic Strings, Arrays, and Objects coding problems?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "Most fresher coding questions rely on 3 patterns: **Frequency Counter** (hash map/object to count occurrences), **Two Pointers** (palindrome, reverse, pair sum), and **Single Pass Scan** (max/min, second largest). Always clarify edge cases first: empty input, duplicates, negative numbers, and case sensitivity.",
    gujaratiExplanation:
      "મોટાભાગના basic coding questions 3 patterns થી સોલ્વ થાય છે: **Frequency Counter (Object/Map)**, **Two Pointers** (palindrome, reverse), અને **Single Pass Scan**. પહેલા edge cases (empty string, duplicates) વિચારી લો.",
    realLifeExample:
      "To check if two words are **anagrams** (\"listen\" and \"silent\"), count each letter in a tally chart (Object/Map) and verify both charts match.",
    interviewAnswer:
      "I follow a structured 4-step problem-solving method: (1) Clarify constraints and edge cases; (2) Describe a simple brute-force solution and its complexity; (3) Optimize using Hash Maps, Two Pointers, or Sliding Window; (4) Write clean code and dry-run an example.",
    followUpQuestions: [
      "How do you find the first non-repeating character in a string?",
      "How do you remove duplicates from an array without `Set`?",
      "How do you find the second largest element in one pass?",
    ],
    practicalExample:
      "Check valid palindrome using Two Pointers — O(n) time, O(1) space:\n```javascript\nfunction isPalindrome(str) {\n  let l = 0, r = str.length - 1;\n  while (l < r) {\n    if (str[l] !== str[r]) return false;\n    l++; r--;\n  }\n  return true;\n}\n```",
    quiz: {
      question: "What is the space complexity of the Two-Pointer palindrome check above?",
      options: ["O(n)", "O(1)", "O(n²)"],
      correctIndex: 1,
      explanation: "It only uses two index integers (`l` and `r`), requiring constant O(1) extra memory.",
    },
    answer:
      "Clarify edge cases → brute force → optimize with Frequency Maps, Two Pointers, or Single Pass → dry run with sample inputs.",
  },
  {
    _id: "cv-dsa-search-sort-2",
    roadmapId: "dsa-coding",
    category: "DSA, Coding and Problem Solving",
    subtopic: "Searching",
    question: "Explain Searching (Linear vs Binary Search) and Sorting algorithms.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Linear Search** checks every element one by one — **O(n)** (works on unsorted arrays). **Binary Search** repeatedly halves the search space on a **sorted** array — **O(log n)**. Simple sorts (Bubble/Selection/Insertion) are **O(n²)**; efficient divide-and-conquer sorts (Merge Sort, Quick Sort avg) are **O(n log n)**.",
    gujaratiExplanation:
      "**Linear Search** એક પછી એક બધા items check કરે છે — **O(n)**. **Binary Search** sorted array ને વારંવાર અડધો કરીને શોધે છે — **O(log n)**. ઝડપી sorting માટે Merge/Quick Sort **O(n log n)** વપરાય છે.",
    realLifeExample:
      "Finding a name in a sorted dictionary: you open to the middle, see if it's before or after, and discard half the book each step — that's **Binary Search**.",
    interviewAnswer:
      "Linear Search runs in O(n) on arbitrary data; Binary Search requires sorted input (or a monotonic predicate) and runs in O(log n) time, O(1) iterative space. Know when sorting shines: Merge Sort guarantees O(n log n) stability with O(n) space; Quick Sort is fast in-place O(n log n) average (O(n²) worst case).",
    followUpQuestions: [
      "Why write `mid = left + Math.floor((right - left) / 2)` instead of `(left + right) / 2`?",
      "What does 'stable sorting algorithm' mean?",
      "What is Binary Search on Answer?",
    ],
    practicalExample:
      "Iterative Binary Search:\n```javascript\nfunction binarySearch(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l <= r) {\n    const mid = l + Math.floor((r - l) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) l = mid + 1;\n    else r = mid - 1;\n  }\n  return -1;\n}\n```",
    quiz: {
      question: "What precondition is required for Binary Search to work on an array?",
      options: ["The array must contain only strings", "The array must be sorted", "The array length must be even"],
      correctIndex: 1,
      explanation: "Binary Search discards half the remaining elements based on sorted ordering.",
    },
    answer:
      "Linear Search: O(n) unsorted. Binary Search: O(log n) sorted. Bubble/Insertion/Selection: O(n²); Merge/Quick Sort: O(n log n).",
  },
  {
    _id: "cv-dsa-ds-2",
    roadmapId: "dsa-coding",
    category: "DSA, Coding and Problem Solving",
    subtopic: "Stack and Queue",
    question: "Explain Recursion, Stack vs Queue, and Linked Lists.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Recursion** is a function calling itself on a smaller problem until a **base case** stops it. A **Stack** is **LIFO** (Last In, First Out — undo history, JS call stack). A **Queue** is **FIFO** (First In, First Out — task queues, BFS). A **Linked List** chains nodes with `value` + `next` pointers (O(1) insert/delete at head, O(n) random access).",
    gujaratiExplanation:
      "**Recursion** માં function નાના problem માટે પોતાને call કરે છે (base case જરૂરી છે!). **Stack** LIFO (છેલ્લે મુકેલું પહેલા નીકળે) અને **Queue** FIFO (પહેલા આવેલું પહેલા જાય) છે. **Linked List** માં nodes `next` pointer થી જોડાયેલા હોય છે.",
    realLifeExample:
      "Stack = pile of plates (take the top plate). Queue = ticket line (first person in line gets served first). Linked List = treasure hunt clues where each note points to the next location.",
    interviewAnswer:
      "Always verify a reachable base case in recursion to avoid stack overflow. Stacks power Valid Parentheses, DFS, and Call Stacks; Queues power BFS and job schedulers (avoid `Array.shift()` O(n) for huge queues — use head pointer or linked list). Linked Lists enable O(1) head mutations and fast/slow pointer cycle detection (Floyd's algorithm).",
    followUpQuestions: [
      "How do you reverse a Singly Linked List iteratively?",
      "How do you detect a cycle in a Linked List with O(1) space?",
      "How do you validate balanced brackets `()[]{}` using a Stack?",
    ],
    practicalExample:
      "Valid Parentheses using a Stack:\n```javascript\nfunction isValid(s) {\n  const stack = [], map = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  for (const ch of s) {\n    if (ch in map) {\n      if (stack.pop() !== map[ch]) return false;\n    } else stack.push(ch);\n  }\n  return stack.length === 0;\n}\n```",
    quiz: {
      question: "Which data structure follows LIFO (Last In, First Out)?",
      options: ["Queue", "Stack", "Linked List only"],
      correctIndex: 1,
      explanation: "A Stack pushes and pops from the top — the last item pushed is the first removed.",
    },
    answer:
      "Recursion needs a base case. Stack = LIFO (parentheses, DFS, call stack). Queue = FIFO (BFS, schedulers). Linked List chains nodes via pointers (O(1) head insert, O(n) lookup).",
  },
  {
    _id: "cv-dsa-bigo-3",
    roadmapId: "dsa-coding",
    category: "DSA, Coding and Problem Solving",
    subtopic: "Time and Space Complexity",
    question: "Explain Time and Space Complexity (Big-O) and optimizing classic coding problems (e.g., Two Sum).",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "**Big-O notation** measures how runtime (**Time**) or extra memory (**Space**) grows as input size `n` increases (ignoring constants): `O(1)` constant < `O(log n)` < `O(n)` < `O(n log n)` < `O(n²)` < `O(2ⁿ)`. Often we trade a little extra memory (`Map`/`Set`) to drop time from `O(n²)` down to `O(n)`.",
    gujaratiExplanation:
      "**Big-O** બતાવે છે કે input `n` વધતાં code નો સમય (Time) કે memory (Space) કેવી રીતે વધે છે. ઘણીવાર `Map`/`Set` ની થોડી extra space વાપરીને આપણે O(n²) સમયને O(n) સુધી ઝડપી બનાવી શકીએ છીએ.",
    realLifeExample:
      "Checking every pair in a room of 1,000 people takes ~500,000 handshakes (`O(n²)`). Using a name-tag lookup board (`Hash Map`) lets each person find their partner in 1 check (`O(n)`).",
    interviewAnswer:
      "Analyze worst-case growth using Big-O: drop constants and lower-order terms. Recognize common optimization trade-offs: Hash Maps reduce Two Sum/Anagrams from O(n²) to O(n) time / O(n) space; Sliding Window solves contiguous subarray/substring problems in O(n) time / O(1) space; DP memoizes overlapping subproblems from exponential O(2ⁿ) down to polynomial time.",
    followUpQuestions: [
      "What is the time & space complexity of `Two Sum` with nested loops vs a Hash Map?",
      "What is the Sliding Window pattern and when does it apply?",
      "What is amortized O(1) time complexity?",
    ],
    practicalExample:
      "Two Sum optimized from O(n²) to O(n) using `Map`:\n```javascript\nfunction twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n```",
    quiz: {
      question: "Which Big-O time complexity scales BEST as `n` grows to 1,000,000?",
      options: ["O(n²)", "O(n log n)", "O(log n)"],
      correctIndex: 2,
      explanation: "`log₂(1,000,000)` is only ~20 steps — dramatically faster than linear or quadratic growth.",
    },
    answer:
      "Big-O measures asymptotic time/space growth (`O(1) < O(log n) < O(n) < O(n log n) < O(n²)`). Trade memory (`Map`/`Set`) or use Sliding Window/Binary Search to cut nested loops.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 14. HR and Real Interview Preparation
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-hr-intro-1",
    roadmapId: "hr-interview",
    category: "HR and Real Interview Preparation",
    subtopic: "Tell me about yourself.",
    question: "How to answer \"Tell me about yourself.\" and \"Explain your project.\" effectively?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "Keep **\"Tell me about yourself\"** to **60–90 seconds** using **Present → Past → Future** (who you are now, relevant projects/experience, why you're excited for this role). For **\"Explain your project\"**, use **Problem → Tech Stack → Your Contribution → Challenge Solved → Impact**.",
    gujaratiExplanation:
      "**\"Tell me about yourself\"** નો જવાબ 60–90 સેકન્ડમાં આપો: **હાલ શું કરો છો (Present) → પહેલાનો અનુભવ/skills (Past) → આ role કેમ જોઈએ છે (Future)**. Project સમજાવતી વખતે Problem, Tech Stack, તમારું કામ અને Impact બોલો.",
    realLifeExample:
      "Think of it like a movie trailer, not reading the entire 300-page script: hook them with highlights and invite them to ask about the details.",
    interviewAnswer:
      "\"I'm a Full Stack MERN developer focused on building responsive React/TypeScript UIs and scalable Node/Express/MongoDB APIs. Recently I built CodeVerse, an interview & learning platform with JWT auth, role-based admin analytics, pagination, and interactive visualizations. I'm excited to bring this end-to-end ownership to your team.\"",
    followUpQuestions: [
      "What was the hardest bug or technical challenge in your project?",
      "If you rebuilt your project today, what would you improve?",
      "How did you handle teamwork or code reviews?",
    ],
    practicalExample:
      "Write your own 4-line project pitch:\n```text\n1. Problem: What does the app solve?\n2. Stack: React, TypeScript, Node, Express, MongoDB...\n3. My Role: Specific features/APIs I owned\n4. Outcome: Speed, users, tests, or learning impact\n```",
    quiz: {
      question: "What is the recommended length for answering \"Tell me about yourself\"?",
      options: ["10 seconds", "60 to 90 seconds", "10 minutes reading your entire resume"],
      correctIndex: 1,
      explanation: "A concise 60–90 second Present-Past-Future pitch keeps the interviewer engaged.",
    },
    answer:
      "Use Present → Past → Future in 60–90 seconds. For projects, cover Problem → Stack → Your Ownership → Hardest Challenge → Result/Impact.",
  },
  {
    _id: "cv-hr-strengths-1",
    roadmapId: "hr-interview",
    category: "HR and Real Interview Preparation",
    subtopic: "Why should we hire you?",
    question: "How to answer \"Why should we hire you?\" and \"What are your strengths and weaknesses?\"",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "Connect your **proven skills** directly to the company's **job description**. For **strengths**, give 2–3 real strengths backed by a short example. For **weaknesses**, share a *real but non-fatal* growth area AND the concrete action you are taking to improve it (never say \"I'm a perfectionist\"!).",
    gujaratiExplanation:
      "**Strengths** સાથે હંમેશા એક નાનું ઉદાહરણ આપો. **Weakness** માં સાચી પણ સુધારી શકાય તેવી વાત કહો અને સાથે એ પણ કહો કે તમે તેને સુધારવા અત્યારે શું કરી રહ્યા છો.",
    realLifeExample:
      "Instead of claiming \"I work too hard,\" say: \"Earlier I spent too long perfecting UI details before sharing drafts; now I time-box MVPs and ask for early feedback.\"",
    interviewAnswer:
      "\"You should hire me because I combine strong MERN fundamentals with practical product ownership — I write clean APIs, debug systematically, and learn new tools fast. A strength is breaking complex tasks into deliverable milestones. An area I'm actively improving is delegating earlier instead of holding tasks too long; I now align on acceptance criteria upfront.\"",
    followUpQuestions: [
      "Give an example of when a strength helped solve an urgent issue.",
      "How do you handle constructive feedback from senior engineers?",
      "Why do you want to join our company specifically?",
    ],
    practicalExample:
      "Weakness formula:\n```text\n[Real Area to Improve] + [What I Learned] + [Action I Take Today]\n```",
    quiz: {
      question: "What makes an answer about your 'weakness' convincing to HR?",
      options: [
        "Saying 'I have no weaknesses'",
        "Sharing a genuine growth area plus concrete steps you're taking to improve it",
        "Saying a fake cliché like 'I care too much'",
      ],
      correctIndex: 1,
      explanation: "Self-awareness plus active self-improvement shows maturity and coachability.",
    },
    answer:
      "Tie strengths directly to the role with concrete examples; frame weaknesses honestly with the exact habit you use to improve.",
  },
  {
    _id: "cv-hr-switch-2",
    roadmapId: "hr-interview",
    category: "HR and Real Interview Preparation",
    subtopic: "Why are you changing your job?",
    question: "How to answer \"Why are you changing your job?\" and \"Explain your current responsibilities.\"",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Stay **100% positive and forward-looking** — *never* criticize your current boss, salary, or colleagues. Frame the switch around **growth, bigger technical challenges, and alignment** with the new company. Summarize your current responsibilities with ownership and measurable results (features shipped, API speed, bug reduction).",
    gujaratiExplanation:
      "નોકરી બદલવાનું કારણ હંમેશા **positive** રાખો — ક્યારેય જૂની company કે boss ની બૂરાઈ ન કરો. નવી તકો, learning અને career growth પર ભાર મૂકો.",
    realLifeExample:
      "Focus on what you are running **toward** (learning, scale, impact), not what you are running **away from**.",
    interviewAnswer:
      "\"I've learned a great deal in my current role owning REST APIs and React dashboards, and I appreciate my team. Now I'm ready for my next step — working on larger-scale production architecture and deeper TypeScript/system-design ownership, which matches this role well.\"",
    followUpQuestions: [
      "What are you proudest of in your current role?",
      "What kind of team culture helps you do your best work?",
      "Are you currently interviewing elsewhere?",
    ],
    practicalExample:
      "Describe responsibilities with Action + Scope + Outcome:\n```text\n\"Owned auth & course APIs in Node/Express serving X users; reduced load time by adding MongoDB indexes and pagination.\"\n```",
    quiz: {
      question: "What should you ALWAYS avoid when explaining why you're leaving your current job?",
      options: [
        "Mentioning desire for technical growth",
        "Badmouthing your current manager or teammates",
        "Highlighting what excites you about the new role",
      ],
      correctIndex: 1,
      explanation: "Criticizing past employers signals poor professionalism to hiring teams.",
    },
    answer:
      "Keep job-change answers positive and growth-focused (no blaming past employers). Describe current responsibilities using owned features and measurable outcomes.",
  },
  {
    _id: "cv-hr-salary-3",
    roadmapId: "hr-interview",
    category: "HR and Real Interview Preparation",
    subtopic: "Salary expectations.",
    question: "How to handle \"Salary expectations.\", \"Notice period\", and \"Joining availability\" professionally?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "Research market ranges before the call. Give a **flexible, data-backed range** (not a desperate low number or rigid demand) and emphasize total compensation & role growth. For **notice period**, always be **honest and clear** — mention official days, whether buyout/early release is possible, and confirm exact availability.",
    gujaratiExplanation:
      "પગાર (Salary) પહેલાં market research કરી રાખો અને એક realistic range આપો (\"I'm flexible based on the overall role\"). **Notice period** હંમેશા સાચો અને સ્પષ્ટ કહો — early release/buyout શક્ય છે કે નહીં તે જણાવો.",
    realLifeExample:
      "Negotiation is a collaborative conversation about value, not an ultimatum. Research + polite confidence wins stronger offers.",
    interviewAnswer:
      "\"Based on my experience with MERN/TypeScript and market benchmarks for this role, I'm expecting a range around ₹X–₹Y LPA, though I'm open to discussing the complete compensation package and growth path. Regarding availability, my official notice period is 30 days, and I can explore an earlier handover once we confirm the offer.\"",
    followUpQuestions: [
      "What if HR asks your current CTC before sharing their budget?",
      "Can you negotiate other benefits (WFH, bonus, learning budget)?",
      "What smart questions should YOU ask the interviewer at the end?",
    ],
    practicalExample:
      "Prepare 2 strong questions to ask at the end of every interview:\n```text\n1. \"What does success look like in the first 90 days for this role?\"\n2. \"How is the engineering team structured and how do you handle code reviews & deployments?\"\n```",
    quiz: {
      question: "What is the best approach to answering 'What are your salary expectations?'",
      options: [
        "Say 'Anything you want to pay me'",
        "Give a researched, realistic range while expressing openness to total package & role fit",
        "Refuse to speak until they send a contract",
      ],
      correctIndex: 1,
      explanation: "A researched range shows market awareness while keeping negotiation constructive.",
    },
    answer:
      "Research market bands, share a realistic flexible range tied to total package, and state your exact notice period and early-release possibility honestly.",
  },
];
