import type { VisualExplanation } from "../model/types";

export interface WorkbookExtra {
  visualExplanation: VisualExplanation;
  howItWorks: string[];
  commonMistakes: string[];
  practiceTasks: string[];
}

export const WORKBOOK_EXTRAS_WEB_JS: Record<string, WorkbookExtra> = {
  // ─── 1. Web Fundamentals ──────────────────────────────────────────────────
  "cv-web-url-1": {
    visualExplanation: {
      title: "Parts of a Website Address (URL)",
      steps: [
        { label: "https://", detail: "Protocol (safe locked road)" },
        { label: "www.example.com", detail: "Domain (shop name)" },
        { label: ":443", detail: "Optional Port (door number)" },
        { label: "/about", detail: "Path (room inside shop)" },
        { label: "?page=2", detail: "Query (extra instruction)" },
      ],
    },
    howItWorks: [
      "You type a URL into the browser address bar and press Enter.",
      "The browser splits the URL into Protocol, Domain, Path, Query, and Fragment.",
      "It asks DNS to convert the Domain into the server's real IP address.",
      "It connects securely using the Protocol (HTTP or HTTPS) and requests the Path.",
      "The server returns the matching page or JSON data, and the browser shows it.",
    ],
    commonMistakes: [
      "Calling the entire URL a 'domain' — the domain is only the website name (example.com).",
      "Forgetting that `?page=2` is a query string, while `#section` stays inside the browser.",
      "Thinking `http://` and `https://` are identical — `https://` encrypts your data safely.",
    ],
    practiceTasks: [
      "Break down `https://shop.codeverse.dev/products/laptop?sort=price#reviews` into all 5 parts.",
      "Write down the difference between URL and URI in 2 simple sentences and say it aloud.",
      "Open any website in Chrome, click the padlock icon, and inspect its HTTPS certificate.",
    ],
  },
  "cv-web-internet-1": {
    visualExplanation: {
      title: "From Infrastructure to Interactive App",
      steps: [
        { label: "Internet", detail: "Global cables & routers" },
        { label: "Browser", detail: "Window you open sites in" },
        { label: "Website", detail: "Mostly read-only pages" },
        { label: "Web App", detail: "Login, save & live actions" },
      ],
    },
    howItWorks: [
      "The Internet connects billions of devices so data packets can travel across the world.",
      "A Website serves static or informational pages (HTML/CSS) mainly for reading.",
      "A Web Application adds user accounts, backend business rules, and a database so your actions persist.",
      "Every click in a web app talks to a server behind the scenes without needing desktop installation.",
    ],
    commonMistakes: [
      "Confusing the Internet (the road network) with the Web (websites travelling on that network).",
      "Connecting a browser directly to a private production database — always go through a backend API.",
      "Thinking every interactive feature requires a separate mobile app instead of a responsive web app.",
    ],
    practiceTasks: [
      "List 3 websites you read weekly and 3 web apps where you log in and save data.",
      "Sketch a 3-box diagram: Browser (Frontend) → Server (Backend) → Database.",
      "Explain aloud to a non-technical friend why Gmail is a web app while a brochure site is a website.",
    ],
  },
  "cv-web-http-1": {
    visualExplanation: {
      title: "HTTP Request & Response Cycle",
      steps: [
        { label: "1. Client", detail: "Browser prepares request" },
        { label: "2. Request", detail: "GET /api/products + headers" },
        { label: "3. Server", detail: "Checks auth & reads DB" },
        { label: "4. Response", detail: "200 OK + JSON body" },
      ],
    },
    howItWorks: [
      "The client picks an HTTP method (GET read, POST create, PUT replace, PATCH partial update, DELETE remove).",
      "With HTTPS, the browser and server first complete a TLS handshake to encrypt all traffic.",
      "The request travels with headers (like `Authorization` and `Content-Type`) and an optional body.",
      "The server processes business logic and returns a numeric status code (`200`, `201`, `400`, `401`, `404`, `500`).",
      "Because HTTP is stateless, each new request must carry proof of identity (like a cookie or token).",
    ],
    commonMistakes: [
      "Sending passwords or private data over plain HTTP instead of HTTPS.",
      "Using `GET` requests to delete or modify database records.",
      "Mixing up `401 Unauthorized` (not logged in) with `403 Forbidden` (logged in, no permission).",
    ],
    practiceTasks: [
      "Open DevTools → Network tab, reload a page, and note 3 status codes you see.",
      "Write down which HTTP method fits each action: list users, create user, rename user, delete user.",
      "Memorize what `200`, `201`, `400`, `401`, `403`, `404`, `409`, and `500` mean in 1 word each.",
    ],
  },
  "cv-web-dns-2": {
    visualExplanation: {
      title: "How DNS Finds a Server IP",
      steps: [
        { label: "Cache", detail: "Browser / OS quick check" },
        { label: "Resolver", detail: "ISP / 8.8.8.8 lookup" },
        { label: "Root & TLD", detail: "Finds .com server" },
        { label: "Authoritative", detail: "Returns real IP" },
      ],
    },
    howItWorks: [
      "Browser checks its own cache and OS hosts cache first to save time.",
      "If not found, it asks the Recursive DNS Resolver (e.g., ISP, Cloudflare `1.1.1.1`).",
      "Resolver asks a Root server, which points to the TLD server (like `.com` or `.in`).",
      "TLD points to the domain's Authoritative nameserver, which returns the exact IP (`A` / `AAAA` record).",
      "Resolver caches that IP for the TTL duration so future visits are instant.",
    ],
    commonMistakes: [
      "Assuming DNS updates apply instantly everywhere — old caches wait until TTL expires.",
      "Confusing `A` records (point to IP) with `CNAME` records (alias to another domain).",
      "Thinking DNS encrypts HTTP traffic — DNS only finds the IP address; TLS encrypts traffic.",
    ],
    practiceTasks: [
      "Run `nslookup google.com` in your terminal and read the returned IP address.",
      "Explain the difference between `A`, `CNAME`, and `MX` records in one line each.",
      "Draw the 4-hop DNS chain on paper without looking.",
    ],
  },
  "cv-web-rest-2": {
    visualExplanation: {
      title: "REST API with JSON Exchange",
      steps: [
        { label: "Frontend", detail: "Calls /api/tasks" },
        { label: "HTTP Verb", detail: "GET / POST / PATCH / DELETE" },
        { label: "JSON Payload", detail: "{ \"title\": \"Study\" }" },
        { label: "Response", detail: "200/201 + updated JSON" },
      ],
    },
    howItWorks: [
      "Design URLs as plural nouns representing resources (`/api/products`, `/api/users/42`).",
      "Use HTTP methods to describe actions rather than verbs inside URLs.",
      "Format request and response bodies as strict JSON (double quotes on keys, no comments, no `undefined`).",
      "Return consistent response structures and meaningful HTTP status codes.",
    ],
    commonMistakes: [
      "Naming endpoints `/getAllUsers` or `/deleteUserById` instead of `GET /users` and `DELETE /users/:id`.",
      "Putting trailing commas, comments, or single quotes inside JSON payloads (JSON rejects all three!).",
      "Always returning HTTP `200 OK` even when validation fails or an item is not found.",
    ],
    practiceTasks: [
      "Design 5 REST endpoints for a simple Notes app (list, view one, create, update title, delete).",
      "Write a valid JSON object representing yourself with string, number, boolean, array, and null fields.",
      "Test your JSON with `JSON.parse()` in the JS Playground.",
    ],
  },
  "cv-web-lifecycle-3": {
    visualExplanation: {
      title: "Full URL-to-Pixels Journey",
      steps: [
        { label: "URL & DNS", detail: "Parse host → get IP" },
        { label: "TCP + TLS", detail: "Open encrypted pipe" },
        { label: "HTTP", detail: "Server sends HTML/assets" },
        { label: "DOM + CSSOM", detail: "Combine into Render Tree" },
        { label: "Layout & Paint", detail: "Pixels appear on screen" },
      ],
    },
    howItWorks: [
      "Browser parses URL, checks cache/HSTS, and resolves the IP via DNS.",
      "TCP 3-way handshake connects to the server/CDN; TLS negotiates encryption keys for HTTPS.",
      "HTTP GET request fetches the initial HTML document.",
      "Browser parses HTML into DOM and CSS into CSSOM, combines them into a Render Tree.",
      "Browser calculates geometry (Layout), draws layers (Paint), composites on GPU, and runs deferred JS.",
    ],
    commonMistakes: [
      "Skipping the browser rendering phase (DOM/CSSOM/Layout/Paint) in senior interviews.",
      "Putting large blocking `<script>` tags in `<head>` without `defer` or `async`.",
      "Ignoring CDN caching and TTFB (Time To First Byte) when diagnosing slow page loads.",
    ],
    practiceTasks: [
      "Open DevTools → Network → click the first HTML document → check Timing breakdown (DNS, SSL, TTFB).",
      "Explain the entire journey aloud in under 90 seconds as a crisp story.",
      "Compare `script` vs `script defer` vs `script async` in a 3-row table.",
    ],
  },

  // ─── 2. HTML ──────────────────────────────────────────────────────────────
  "cv-html-structure-1": {
    visualExplanation: {
      title: "Anatomy of an HTML Document & Element",
      steps: [
        { label: "<!DOCTYPE html>", detail: "Tells browser: HTML5!" },
        { label: "<head>", detail: "Hidden info: title, meta" },
        { label: "<body>", detail: "Visible content on screen" },
        { label: "Element", detail: "<p attr=\"x\">Text</p>" },
      ],
    },
    howItWorks: [
      "Browser reads `<!DOCTYPE html>` so it uses modern standards mode.",
      "Inside `<head>`, it loads character encoding (`UTF-8`), mobile viewport meta, CSS, and page title.",
      "Inside `<body>`, it reads headings, paragraphs, links, images, lists, and tables top to bottom.",
      "Each opening tag + content + closing tag becomes a node in the browser's DOM tree.",
    ],
    commonMistakes: [
      "Calling HTML a programming language — HTML is a **markup language** for structure (no loops/if).",
      "Using `<h1>`–`<h6>` just to make text bigger instead of proper CSS font sizes.",
      "Using `<table>` for whole page layouts instead of tabular data.",
    ],
    practiceTasks: [
      "Hand-type a complete HTML5 profile page from memory with heading, paragraph, list, link, and image.",
      "Add a clean 3-column skills `<table>` using `<thead>`, `<tbody>`, `<th>`, and `<td>`.",
      "Check what happens on mobile if you remove `<meta name=\"viewport\" ...>`.",
    ],
  },
  "cv-html-forms-1": {
    visualExplanation: {
      title: "How an HTML Form Submits Data",
      steps: [
        { label: "<label for>", detail: "Names the input clearly" },
        { label: "<input type>", detail: "Picks keyboard & rules" },
        { label: "HTML Checks", detail: "required / minlength" },
        { label: "Submit", detail: "Sends data to backend" },
      ],
    },
    howItWorks: [
      "User clicks a `<label>` or field — matching `for` and `id` focuses the input automatically.",
      "Browser picks a helpful input behavior (`email` checks `@`, `password` hides characters, `date` opens picker).",
      "When clicking `<button type=\"submit\">`, browser runs native checks (`required`, `pattern`, `min`).",
      "If valid, the form sends `name=value` pairs to your backend — where validation MUST happen again.",
    ],
    commonMistakes: [
      "Forgetting the `name` attribute — without `name`, classic form data won't include that field.",
      "Trusting HTML `required` as security — anyone can bypass it in DevTools or Postman!",
      "Giving radio buttons different `name` values so users can accidentally select more than one.",
    ],
    practiceTasks: [
      "Build a Contact Form with Name, Email, Phone, Role dropdown, Message, and Submit button.",
      "Add `required` and `minlength=\"8\"` to a password input and test submitting empty.",
      "Compare `button type=\"button\"` vs `type=\"submit\"` inside a `<form>`.",
    ],
  },
  "cv-html-semantic-2": {
    visualExplanation: {
      title: "Semantic Page Blueprint",
      steps: [
        { label: "<header>", detail: "Logo & top bar" },
        { label: "<nav>", detail: "Main links" },
        { label: "<main>", detail: "Unique page content" },
        { label: "<article>/<aside>", detail: "Post & sidebar" },
        { label: "<footer>", detail: "Copyright & links" },
      ],
    },
    howItWorks: [
      "Semantic tags announce the *meaning* of each block instead of wrapping everything in anonymous `<div>`s.",
      "Search engine crawlers prioritize headings and content inside `<main>` and `<article>` for SEO.",
      "Screen readers let blind users jump straight to `<nav>` or `<main>` using landmarks.",
      "Teammates immediately understand the page structure when reading your code.",
    ],
    commonMistakes: [
      "Building an entire page out of nested `<div>` tags (\"div soup\").",
      "Using more than one `<main>` element visible at the same time.",
      "Forgetting meaningful `<img alt=\"...\">` descriptions for SEO and screen readers.",
    ],
    practiceTasks: [
      "Refactor a `div`-based blog layout into `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`.",
      "Inspect any favorite website with DevTools and list which semantic tags it uses.",
      "Write `<meta name=\"description\">` and `<title>` tags tailored for a portfolio page.",
    ],
  },
  "cv-html-a11y-3": {
    visualExplanation: {
      title: "Accessibility Decision Order",
      steps: [
        { label: "1. Native HTML", detail: "Use <button>, <a>, <label>" },
        { label: "2. Keyboard", detail: "Tab, Enter, Space, Esc" },
        { label: "3. Contrast", detail: "WCAG AA 4.5:1 ratio" },
        { label: "4. ARIA", detail: "Add only when needed" },
      ],
    },
    howItWorks: [
      "Start with native semantic elements — `<button>` already includes focus, Enter, and Space support.",
      "Ensure users can reach and trigger every control using only the keyboard (visible focus ring!).",
      "Maintain strong text contrast and never communicate meaning by color alone (add text/icons too).",
      "Add ARIA attributes (`aria-expanded`, `aria-label`, `aria-live`) only for custom widgets like accordions/modals.",
    ],
    commonMistakes: [
      "Writing `<div onClick={...}>` instead of `<button>` — breaks keyboard & screen reader users.",
      "Removing focus outlines (`outline: none`) without replacing them with `:focus-visible` styling.",
      "Leaving `alt` off images or writing unhelpful text like `alt=\"image123.png\"`.",
    ],
    practiceTasks: [
      "Try navigating your own CodeVerse dashboard using only `Tab`, `Shift+Tab`, `Enter`, and `Esc`.",
      "Build an accessible toggle button using `aria-expanded` and `aria-controls`.",
      "Run Chrome Lighthouse → Accessibility audit on any page and read the top 2 suggestions.",
    ],
  },

  // ─── 3. CSS ───────────────────────────────────────────────────────────────
  "cv-css-boxmodel-1": {
    visualExplanation: {
      title: "The 4 Layers of Every CSS Box",
      steps: [
        { label: "Content", detail: "Text / image inside" },
        { label: "Padding", detail: "Inner breathing room" },
        { label: "Border", detail: "Visible edge line" },
        { label: "Margin", detail: "Outer gap from others" },
      ],
    },
    howItWorks: [
      "The browser treats every HTML element as a rectangle with Content, Padding, Border, and Margin.",
      "By default (`content-box`), adding padding or border *increases* the total box width.",
      "Setting `* { box-sizing: border-box; }` forces padding and border to fit *inside* the declared width.",
      "External CSS files let browsers cache styles across multiple pages for faster loading.",
    ],
    commonMistakes: [
      "Confusing padding (space *inside* the border) with margin (space *outside* the border).",
      "Forgetting `box-sizing: border-box` and wondering why a `100%` box overflows horizontally.",
      "Overusing inline styles instead of reusable classes in external stylesheets.",
    ],
    practiceTasks: [
      "Create a card with `width: 250px; padding: 20px; border: 4px solid` and compare `content-box` vs `border-box`.",
      "Open DevTools → Elements → Computed tab and hover over the Box Model diagram.",
      "Explain why vertical margins between two `<p>` tags collapse into one.",
    ],
  },
  "cv-css-position-1": {
    visualExplanation: {
      title: "Choosing the Right CSS Position",
      steps: [
        { label: "static", detail: "Normal page flow" },
        { label: "relative", detail: "Offset self; anchor kids" },
        { label: "absolute", detail: "Pin to nearest parent" },
        { label: "fixed", detail: "Pin to screen viewport" },
        { label: "sticky", detail: "Sticks while scrolling" },
      ],
    },
    howItWorks: [
      "`static` follows normal top-to-bottom / left-to-right document flow and ignores `top`/`left`.",
      "`relative` stays in flow but lets you nudge it and serves as the anchor for `absolute` children.",
      "`absolute` leaves normal flow and positions relative to the nearest non-static ancestor.",
      "`fixed` sticks to the browser viewport regardless of scroll; `sticky` toggles between relative and fixed inside its parent.",
    ],
    commonMistakes: [
      "Using `position: absolute` without adding `position: relative` to the parent (so it flies to `body`!).",
      "Adding `overflow: hidden` on a parent of a `position: sticky` header — it stops sticking!",
      "Thinking `display: none` and `visibility: hidden` are the same (`none` removes space; `hidden` keeps it).",
    ],
    practiceTasks: [
      "Build a profile card with a green 'Online' dot anchored using `relative` + `absolute`.",
      "Create a sticky section heading inside a scrollable container.",
      "Test `display: block` vs `inline` vs `inline-block` on 3 `<span>` elements.",
    ],
  },
  "cv-css-layout-2": {
    visualExplanation: {
      title: "Flexbox (1D) vs CSS Grid (2D)",
      steps: [
        { label: "Flexbox", detail: "1 direction: Row OR Col" },
        { label: "CSS Grid", detail: "2 directions: Rows & Cols" },
        { label: "Fluid Units", detail: "rem, %, clamp(), fr" },
        { label: "Media Query", detail: "Adapt per screen size" },
      ],
    },
    howItWorks: [
      "Start mobile-first with clean single-column stacked layout so small phones look great by default.",
      "Use Flexbox (`justify-content`, `align-items`, `gap`) for navbars, toolbars, and centering items.",
      "Use CSS Grid (`repeat(auto-fit, minmax(240px, 1fr))`) for multi-column card galleries and dashboards.",
      "Layer `@media (min-width: 768px)` rules to smoothly expand layout on tablets and desktops.",
    ],
    commonMistakes: [
      "Using fixed pixel widths like `width: 1200px` that cause ugly horizontal scrollbars on phones.",
      "Using CSS `float` for modern layouts instead of Flexbox/Grid.",
      "Forgetting `img { max-width: 100%; height: auto; }` so images burst out of cards.",
    ],
    practiceTasks: [
      "Build a responsive navbar with logo on the left and links on the right using Flexbox.",
      "Build a 1→2→3 column responsive card grid with zero media queries using `auto-fit` + `minmax`.",
      "Resize your browser to `375px` mobile width and verify zero horizontal scrolling.",
    ],
  },
  "cv-css-specificity-3": {
    visualExplanation: {
      title: "CSS Specificity Priority Score",
      steps: [
        { label: "!important", detail: "Emergency override" },
        { label: "Inline (1,0,0,0)", detail: "style=\"...\"" },
        { label: "ID (0,1,0,0)", detail: "#header" },
        { label: "Class (0,0,1,0)", detail: ".btn, :hover" },
        { label: "Tag (0,0,0,1)", detail: "p, div, ::before" },
      ],
    },
    howItWorks: [
      "When two CSS rules target the same element and property, the browser compares their specificity tuple.",
      "Higher category always wins — 1 ID beats even 10 classes!",
      "If scores tie, whichever rule appears later in the stylesheet wins.",
      "For 60fps animations, animating `transform` and `opacity` keeps work on the GPU compositor thread.",
    ],
    commonMistakes: [
      "Spamming `!important` to fix CSS bugs instead of cleaning up selector specificity.",
      "Mixing up pseudo-classes (`:hover`, `:focus-visible`) with pseudo-elements (`::before`, `::after`).",
      "Animating `width`, `height`, or `top` which triggers jerky layout recalculations every frame.",
    ],
    practiceTasks: [
      "Calculate the exact specificity of: `#nav ul li.active a:hover` vs `.menu .active`.",
      "Create a smooth hover button lift animating only `transform` and `box-shadow` / `opacity`.",
      "Add a subtle `::before` decorative bullet on a list item without extra HTML tags.",
    ],
  },

  // ─── 4. JavaScript ────────────────────────────────────────────────────────
  "cv-js-vars-1": {
    visualExplanation: {
      title: "var vs let vs const Rules",
      steps: [
        { label: "var", detail: "Function scope · hoisted undefined" },
        { label: "let", detail: "Block scope · reassignable · TDZ" },
        { label: "const", detail: "Block scope · fixed binding · TDZ" },
      ],
    },
    howItWorks: [
      "Before executing code, JS scans declarations (Memory Creation phase).",
      "`var` is initialized to `undefined` and ignores `{ }` block boundaries (only respects functions).",
      "`let` and `const` live strictly inside `{ }` and stay uninitialized in the Temporal Dead Zone until their line runs.",
      "`const` locks the variable label (reference), though properties inside a `const` object/array can still change.",
    ],
    commonMistakes: [
      "Thinking `const obj = { a: 1 }` makes `obj.a` unchangeable — it only blocks `obj = ...`!",
      "Using `var` in `for` loops with `setTimeout` and wondering why it prints the final number every time.",
      "Reading `let` or `const` before declaration expecting `undefined` instead of `ReferenceError`.",
    ],
    practiceTasks: [
      "Predict the output of `console.log(x); var x = 5;` vs `console.log(y); let y = 5;`.",
      "Write a `for` loop with `let` and `setTimeout` that prints `0, 1, 2`.",
      "Create a `const user` object, update `user.name`, and verify it works — then try `user = {}`.",
    ],
  },
  "cv-js-types-1": {
    visualExplanation: {
      title: "Copy by Value vs Copy by Reference",
      steps: [
        { label: "Primitive (Value)", detail: "String, Number, Bool, Null..." },
        { label: "Stack Copy", detail: "Independent clone" },
        { label: "Object (Reference)", detail: "Object, Array, Function" },
        { label: "Heap Link", detail: "Both point to same data" },
      ],
    },
    howItWorks: [
      "Primitives store the actual value directly and cannot be mutated in place.",
      "Objects/arrays live in heap memory; variables hold the address (pointer) to that object.",
      "Spread `{ ...user }` creates a **shallow** copy — top-level fields copy, nested objects still share links!",
      "Using `===` compares both value AND type with zero surprise coercion.",
    ],
    commonMistakes: [
      "Using `==` and getting bitten by quirks like `\"\" == 0` (`true`) or `\"5\" == 5` (`true`).",
      "Assuming `{ ...user }` deep-clones nested objects like `user.address.city`.",
      "Confusing `typeof null === \"object\"` (a famous 1995 JavaScript quirk) — check `value === null` instead.",
    ],
    practiceTasks: [
      "Run `0 == false`, `0 === false`, `null == undefined`, `null === undefined` and explain each result.",
      "Show in code how shallow copying `{ ...user }` still mutates a nested `address` object.",
      "Fix the nested copy using `structuredClone(user)`.",
    ],
  },
  "cv-js-methods-1": {
    visualExplanation: {
      title: "Choosing the Right Array Method",
      steps: [
        { label: "map()", detail: "Transform every item → same length" },
        { label: "filter()", detail: "Keep matching items → subset" },
        { label: "find()", detail: "First matching item → 1 value" },
        { label: "reduce()", detail: "Combine all → 1 total/object" },
      ],
    },
    howItWorks: [
      "Pass a small callback function telling JS what to do with each item.",
      "`map`, `filter`, and `reduce` do NOT mutate the original array — ideal for React state!",
      "`slice(start, end)` copies a chunk safely; `splice(start, count)` modifies the original array in place.",
      "You can chain `items.filter(...).map(...).reduce(...)` cleanly from top to bottom.",
    ],
    commonMistakes: [
      "Using `map()` instead of `forEach()` when you don't need the returned new array.",
      "Calling `[10, 2, 1].sort()` without `(a, b) => a - b` (it sorts as text: `[1, 10, 2]`!).",
      "Forgetting the initial value `0` in `reduce((sum, n) => sum + n, 0)` on empty arrays.",
    ],
    practiceTasks: [
      "Given `[100, 250, 400, 50]`, use `filter` + `map` + `reduce` to total prices ≥ 100 with 18% tax.",
      "Write one example proving `slice()` keeps the original array unchanged while `splice()` mutates it.",
      "Sort `[40, 5, 100, 12]` numerically in ascending and descending order.",
    ],
  },
  "cv-js-closures-2": {
    visualExplanation: {
      title: "Closure: Function + Its Backpack",
      steps: [
        { label: "Outer Runs", detail: "Creates let count = 0" },
        { label: "Returns Inner", detail: "Inner packs count ref" },
        { label: "Outer Ends", detail: "Stack frame pops" },
        { label: "Inner Called", detail: "Still updates count!" },
      ],
    },
    howItWorks: [
      "JavaScript uses **lexical scope** — a function's access is decided by where it was written in the file.",
      "When an outer function returns an inner function that references an outer variable, JS keeps that variable alive in heap memory.",
      "Each call to the outer factory creates a fresh, private backpack completely isolated from other calls.",
      "Closures power private counters, `debounce`, `throttle`, currying, and React hooks.",
    ],
    commonMistakes: [
      "Thinking closures store a frozen *snapshot* value — they capture a **live reference**!",
      "Forgetting that holding huge arrays inside long-lived closures prevents garbage collection.",
      "Not realizing `useEffect` stale state bugs happen because of outdated closure references.",
    ],
    practiceTasks: [
      "Create two independent counters with `createCounter()` and confirm one doesn't affect the other.",
      "Write a simple `makeMultiplier(x)` closure so `double(5)` returns `10`.",
      "Explain why `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` prints `3, 3, 3`.",
    ],
  },
  "cv-js-this-2": {
    visualExplanation: {
      title: "How JS Decides `this`",
      steps: [
        { label: "Arrow Fn", detail: "Inherits outer `this`" },
        { label: "new Fn()", detail: "Brand new object" },
        { label: "call/apply/bind", detail: "Explicit object you pass" },
        { label: "obj.method()", detail: "Object before the dot" },
      ],
    },
    howItWorks: [
      "Normal functions decide `this` dynamically based on **how they are called**.",
      "Arrow functions ignore call-site binding and borrow `this` from the enclosing scope.",
      "`call(ctx, a, b)` runs immediately with separate args; `apply(ctx, [a, b])` runs immediately with an array.",
      "`bind(ctx, a)` returns a brand new function ready to be called later (e.g., as an event handler).",
    ],
    commonMistakes: [
      "Using an arrow function as an object method and expecting `this.name` to read the object.",
      "Passing `obj.greet` directly to `setTimeout(obj.greet, 100)` — it loses `this` without `.bind(obj)`!",
      "Expecting `bind()` to run the function immediately like `call()` does.",
    ],
    practiceTasks: [
      "Invoke one `introduce(city, role)` function using `call`, `apply`, and `bind` on two user objects.",
      "Show in code the difference between a regular method and an arrow method inside an object.",
      "Fix a broken `setTimeout(person.sayHi, 0)` call using `bind`.",
    ],
  },
  "cv-js-events-2": {
    visualExplanation: {
      title: "Event Propagation & Delegation",
      steps: [
        { label: "1. Capture", detail: "document → div → button" },
        { label: "2. Target", detail: "Actual clicked element" },
        { label: "3. Bubble", detail: "button → div → document" },
        { label: "Delegation", detail: "1 listener on parent!" },
      ],
    },
    howItWorks: [
      "When you click a button inside a list, the event travels down (Capturing), hits the Target, then bubbles up (Bubbling).",
      "By default, `addEventListener` listens during the **Bubbling** phase.",
      "Event Delegation attaches **one** listener to a parent container and checks `e.target.closest(...)`.",
      "Even items added later via JavaScript automatically work with zero extra listeners!",
    ],
    commonMistakes: [
      "Confusing `e.target` (actual clicked child) with `e.currentTarget` (element owning the listener).",
      "Mixing up `e.preventDefault()` (stops form reload/link nav) with `e.stopPropagation()` (stops bubbling).",
      "Attaching a separate listener to every row in a 500-row table instead of delegating to `<tbody>`.",
    ],
    practiceTasks: [
      "Build a dynamic `<ul>` where clicking any `<li>` (even newly added ones) logs its text via 1 listener.",
      "Test clicking a nested `<span>` inside a `<button>` and log both `e.target` and `e.currentTarget`.",
      "Explain why `focus` doesn't bubble while `focusin` does.",
    ],
  },
  "cv-js-eventloop-3": {
    visualExplanation: {
      title: "JavaScript Event Loop Execution Order",
      steps: [
        { label: "1. Call Stack", detail: "Runs sync lines first" },
        { label: "2. Web APIs", detail: "Handles timers & fetch" },
        { label: "3. Microtasks", detail: "Promises/await (ALL drain)" },
        { label: "4. Macrotasks", detail: "setTimeout (1 per turn)" },
      ],
    },
    howItWorks: [
      "Synchronous code runs immediately line-by-line on the single Call Stack.",
      "Async operations (`fetch`, `setTimeout`) hand off waiting work to the browser/Node runtime.",
      "When finished, Promise `.then`/`await` callbacks enter the high-priority **Microtask Queue**; timers enter the **Macrotask Queue**.",
      "As soon as the Call Stack is empty, the Event Loop drains **every** Microtask before picking one Macrotask.",
    ],
    commonMistakes: [
      "Thinking `setTimeout(fn, 0)` runs immediately before Promises — Promises ALWAYS win!",
      "Forgetting `if (!res.ok) throw ...` after `fetch()` (`fetch` only rejects on network failure, not HTTP 404/500!).",
      "Calling `await` inside a loop sequentially when `Promise.all()` could run independent requests in parallel.",
    ],
    practiceTasks: [
      "Run the Event Loop Output Prediction challenge in the **JS Playground** tab.",
      "Write a `try/catch` `async/await` function that checks `res.ok` before calling `res.json()`.",
      "Predict output order when a Promise callback schedules another Promise callback AND a `setTimeout`.",
    ],
  },

  // ─── 5. React.js ──────────────────────────────────────────────────────────
  "cv-react-basics-1": {
    visualExplanation: {
      title: "How React Renders UI from Data",
      steps: [
        { label: "JSX Code", detail: "HTML-like syntax in JS" },
        { label: "Transpiler", detail: "Babel/SWC → JS calls" },
        { label: "Virtual DOM", detail: "Lightweight JS tree" },
        { label: "Diff & Patch", detail: "Updates only changed DOM" },
      ],
    },
    howItWorks: [
      "You split a screen into reusable PascalCase functions called **Components**.",
      "Each component takes `props` (inputs) and returns **JSX** describing what the screen should look like.",
      "Build tools convert JSX into JavaScript function calls (`jsx()`) that browsers understand.",
      "When data changes, React compares the old and new Virtual DOM and updates only the minimal real DOM nodes.",
    ],
    commonMistakes: [
      "Naming components lowercase (`welcome`) instead of PascalCase (`Welcome`) — React treats lowercase as HTML tags!",
      "Returning two sibling elements without wrapping them in a parent or Fragment `<>...</>`.",
      "Using HTML's `class` instead of JSX's `className` (or `for` instead of `htmlFor`).",
    ],
    practiceTasks: [
      "Create a reusable `<UserBadge name role />` component and render 3 different cards.",
      "Remember the rule: `UI = f(state)` — explain what this formula means in plain English.",
      "Check the **JSX Visualizer** inside Learning Tracker for a live breakdown.",
    ],
  },
  "cv-react-props-state-1": {
    visualExplanation: {
      title: "Props (Downward) vs State (Internal)",
      steps: [
        { label: "Parent", detail: "Owns state & passes props" },
        { label: "Props →", detail: "Read-only inputs to child" },
        { label: "Child State", detail: "Local memory + setter" },
        { label: "Re-render", detail: "State change redraws UI" },
      ],
    },
    howItWorks: [
      "Data flows in **one direction** (parent → child) via `props`; children cannot edit received props.",
      "When a component needs memory that updates the screen (count, input text, modal open), use `useState`.",
      "Never mutate state arrays/objects directly (`arr.push()`); always pass a **brand new copy** (`[...arr, item]`).",
      "Give every item in `.map()` a stable unique `key` (like `item.id`) so React tracks reordering safely.",
    ],
    commonMistakes: [
      "Mutating state directly (`user.name = \"X\"; setUser(user);`) — same object reference means React skips re-rendering!",
      "Using array `index` as `key` on lists where items can be added, deleted, or reordered.",
      "Forgetting to wrap `onClick={() => handleDelete(id)}` (writing `onClick={handleDelete(id)}` calls it immediately!).",
    ],
    practiceTasks: [
      "Build a simple Counter with `+`, `-`, and `Reset` buttons using `setCount(c => c + 1)`.",
      "Render an array of tasks with empty-state text (`No tasks yet`) and a delete button on each item.",
      "Explain lifting state up when two sibling components need the same search text.",
    ],
  },
  "cv-react-hooks-2": {
    visualExplanation: {
      title: "When to Use Each Core Hook",
      steps: [
        { label: "useState", detail: "Changes trigger re-render" },
        { label: "useEffect", detail: "Sync with API / timer / DOM" },
        { label: "useRef", detail: "Persist value, NO re-render" },
        { label: "Cleanup ()", detail: "Abort fetch / clear timer" },
      ],
    },
    howItWorks: [
      "`useState` stores reactive UI values; calling the setter schedules a fresh render.",
      "`useEffect` runs **after** the screen paints, re-running whenever values in its dependency array change.",
      "Returning a cleanup function cancels stale timers, listeners, or `AbortController` requests.",
      "`useRef` holds a `{ current }` box that stays alive across renders without causing re-renders.",
    ],
    commonMistakes: [
      "Forgetting the dependency array in `useEffect` — causes it to run after *every* single render (infinite API loop!).",
      "Calling Hooks inside `if` conditions, loops, or nested functions (breaks React's Hook order rule!).",
      "Using `useEffect` for simple derived values you could compute directly during render.",
    ],
    practiceTasks: [
      "Add an `AbortController` cleanup inside a `useEffect` that fetches JSON.",
      "Use `useRef` to automatically focus a search `<input>` when clicking a button.",
      "Read the 2 Rules of Hooks aloud and explain *why* they exist.",
    ],
  },
  "cv-react-memo-2": {
    visualExplanation: {
      title: "useMemo vs useCallback Side-by-Side",
      steps: [
        { label: "useMemo", detail: "Caches computed VALUE" },
        { label: "useCallback", detail: "Caches FUNCTION reference" },
        { label: "React.memo", detail: "Skips child re-render" },
        { label: "Deps [a, b]", detail: "Recompute only if changed" },
      ],
    },
    howItWorks: [
      "Every time a React component re-renders, local calculations re-run and new function references are created.",
      "`useMemo(() => compute(a), [a])` skips re-running `compute(a)` if `a` didn't change.",
      "`useCallback(fn, [a])` keeps the exact same function object identity so `React.memo` children see unchanged props.",
      "Always measure first — memoization itself costs memory and dependency comparisons!",
    ],
    commonMistakes: [
      "Wrapping *every* tiny calculation and click handler in `useMemo`/`useCallback` blindly.",
      "Using `useCallback` without wrapping the receiving child in `React.memo` (usually zero benefit!).",
      "Leaving out dependencies inside `[...]` and accidentally reading stale values.",
    ],
    practiceTasks: [
      "Explain the difference between `useMemo` and `useCallback` in one crisp sentence.",
      "Refactor a slow `.filter().sort()` derived list with `useMemo`.",
      "Check React DevTools Profiler to verify whether a child actually stops re-rendering.",
    ],
  },
  "cv-react-state-2": {
    visualExplanation: {
      title: "Choosing the Right React State Tool",
      steps: [
        { label: "Local State", detail: "useState (1 component)" },
        { label: "Context API", detail: "Theme / Auth (low churn)" },
        { label: "Redux Toolkit", detail: "Complex shared client state" },
        { label: "TanStack Query", detail: "Server cache & refetching" },
      ],
    },
    howItWorks: [
      "Keep state as close as possible to the component that uses it (colocation).",
      "For controlled inputs, React state drives `value` and `onChange` updates it on every keystroke.",
      "Use Context for slow-changing global settings (theme/language/user); Redux Toolkit for complex multi-slice client state.",
      "Extract repeated logic (debounce, localStorage, fetch) into custom hooks starting with `use...`.",
    ],
    commonMistakes: [
      "Putting *everything* (even API lists and modal toggles) into Redux or one giant Context.",
      "Creating a custom hook whose name doesn't start with `use` (breaks React linter & Rules of Hooks).",
      "Skipping server-side validation just because your React form validates inputs nicely.",
    ],
    practiceTasks: [
      "Write a custom `useLocalStorage(key, initialValue)` hook in 15 lines.",
      "Compare controlled vs uncontrolled input behavior on a login form.",
      "Explain when TanStack Query replaces manual `useEffect` + `useState` API fetching.",
    ],
  },
  "cv-react-perf-3": {
    visualExplanation: {
      title: "Measure-First React Optimization Flow",
      steps: [
        { label: "1. Profile", detail: "DevTools & Lighthouse" },
        { label: "2. Bundle", detail: "React.lazy + Suspense" },
        { label: "3. Renders", detail: "Colocate + virtualize" },
        { label: "4. Network", detail: "Cache + paginate + abort" },
      ],
    },
    howItWorks: [
      "Profile first so you fix real bottlenecks instead of guessing.",
      "Split routes lazily so users download only the JS needed for the page they opened.",
      "Colocate state down, split large contexts, virtualize 1,000+ row lists, and use `useTransition` for heavy filtering.",
      "Cache API data (TanStack Query), debounce searches, and paginate server responses.",
    ],
    commonMistakes: [
      "Optimizing prematurely before measuring with React DevTools Profiler.",
      "Rendering thousands of hidden table rows in the DOM without virtualization.",
      "Storing derived state via `useEffect` (causes extra wasted double-renders).",
    ],
    practiceTasks: [
      "Inspect CodeVerse's Vite build output and identify the largest lazy chunks.",
      "Wrap a heavy route component in `React.lazy` + `<Suspense>`.",
      "List 3 optimizations you would explain first in a senior React interview.",
    ],
  },

  // ─── 6. TypeScript ────────────────────────────────────────────────────────
  "cv-ts-intro-1": {
    visualExplanation: {
      title: "Compile Time vs Runtime in TypeScript",
      steps: [
        { label: "Write .ts/.tsx", detail: "Add clear types" },
        { label: "Type Check", detail: "tsc catches bugs early" },
        { label: "Erase Types", detail: "Outputs plain .js" },
        { label: "Run App", detail: "Zero runtime overhead" },
      ],
    },
    howItWorks: [
      "TypeScript analyzes your variable, parameter, and return types while you code and during `npm run build`.",
      "If you typo a property or pass a string where a number is expected, it flags the mistake immediately.",
      "During compilation, all type annotations are stripped away leaving normal JavaScript.",
      "At runtime, still validate untrusted API inputs with Zod — TS types disappear once compiled!",
    ],
    commonMistakes: [
      "Thinking TypeScript validates live API JSON at runtime (it does NOT — use Zod!).",
      "Escaping type errors with `: any` everywhere instead of fixing types or using `unknown`.",
      "Manually typing obvious primitives like `const count: number = 0` when TS already infers it.",
    ],
    practiceTasks: [
      "Convert a small JS `greet(user)` helper into TypeScript with a `User` type and optional `email?`.",
      "Compare `any` vs `unknown` vs `never` with a 1-line example for each.",
      "Run `tsc --noEmit` in a TypeScript project and inspect the output.",
    ],
  },
  "cv-ts-types-2": {
    visualExplanation: {
      title: "Choosing interface vs type vs union",
      steps: [
        { label: "interface", detail: "Object contracts & extends" },
        { label: "type alias", detail: "Unions, tuples & mapped" },
        { label: "Union", detail: "\"idle\" | \"loading\" | \"done\"" },
        { label: "Narrowing", detail: "typeof / in / switch check" },
      ],
    },
    howItWorks: [
      "Use `interface` for clean object shapes that may be extended by classes or other interfaces.",
      "Use `type` for unions (`string | number`), string literal states, intersections (`&`), and utility types.",
      "Before using type-specific methods on a union, narrow it using `typeof`, `Array.isArray`, or a `status` field.",
    ],
    commonMistakes: [
      "Forgetting to narrow `string | number` before calling `.toUpperCase()`.",
      "Using TypeScript `enum` when a lighter literal union (`\"easy\" | \"medium\" | \"hard\"`) is cleaner.",
      "Assuming `interface` can directly express a union type — only `type` can.",
    ],
    practiceTasks: [
      "Model an API state using a discriminated union (`loading` | `success` | `error`).",
      "Write a `printId(id: string | number)` function that narrows using `typeof`.",
      "Refactor a numeric `enum` into a string literal union.",
    ],
  },
  "cv-ts-react-2": {
    visualExplanation: {
      title: "Typing Common React Patterns",
      steps: [
        { label: "Props", detail: "interface CardProps { ... }" },
        { label: "Children", detail: "React.ReactNode" },
        { label: "Nullable State", detail: "useState<User | null>(null)" },
        { label: "DOM Events", detail: "React.ChangeEvent<HTMLInputElement>" },
      ],
    },
    howItWorks: [
      "Define explicit prop interfaces so parent components get instant autocomplete and error checks.",
      "Let TS infer simple state (`useState(0)`), and add generics when state starts `null` or holds a union.",
      "Use React's built-in event types and `useRef<HTMLInputElement>(null)` for safe DOM interactions.",
    ],
    commonMistakes: [
      "Typing event handlers as `(e: any)` instead of `React.ChangeEvent<HTMLInputElement>`.",
      "Forgetting `| null` when initializing `useState<User | null>(null)`.",
      "Using `JSX.Element` for `children` when `React.ReactNode` handles strings, arrays, and null too.",
    ],
    practiceTasks: [
      "Build a typed `<Badge label variant=\"success\" | \"warning\" />` component.",
      "Type a form `onSubmit` handler with `React.FormEvent<HTMLFormElement>`.",
      "Extend native `<button>` attributes using `React.ButtonHTMLAttributes<HTMLButtonElement>`.",
    ],
  },
  "cv-ts-generics-3": {
    visualExplanation: {
      title: "Generic Flow & Utility Transformations",
      steps: [
        { label: "Input <T>", detail: "Caller picks exact type" },
        { label: "Constraint", detail: "T extends { id: string }" },
        { label: "Utility Type", detail: "Partial / Pick / Omit" },
        { label: "Safe Output", detail: "Exact type preserved!" },
      ],
    },
    howItWorks: [
      "A generic parameter `<T>` acts like a placeholder variable for a type, filled in automatically by the caller.",
      "Utility types transform an existing interface into specialized DTOs so you never duplicate fields.",
      "Combine generics with API wrappers (`ApiResponse<User[]>`) for end-to-end autocomplete.",
    ],
    commonMistakes: [
      "Using `any` in helper functions like `first(items)` and losing all autocomplete.",
      "Duplicating `User`, `PublicUser`, and `UpdateUser` manually instead of using `Omit` / `Partial` / `Pick`.",
      "Forgetting `T extends ...` constraints when reading properties like `item.id` inside a generic function.",
    ],
    practiceTasks: [
      "Write a generic `firstItem<T>(arr: T[]): T | undefined` function.",
      "Derive `PublicUser` (no `password`) and `UpdateUserDto` (optional `name`, `email`) from `User`.",
      "Create a typed `Record<Difficulty, string>` color map.",
    ],
  },
};
