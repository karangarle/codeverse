import type { StructuredInterviewQuestion } from "../../model/types";

export const webAndFrontendQuestions: StructuredInterviewQuestion[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 1. Web Fundamentals
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-web-url-1",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is a URL?",
    question: "What is a URL?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "URL stands for Uniform Resource Locator. It is the address used to locate a resource on the internet.",
    gujaratiExplanation:
      "URL એટલે Internet પર કોઈ Website, Page કે Resource સુધી પહોંચવાનું Address.",
    realLifeExample:
      "Just like your home has an address, a website also has an address.\n\n**Example URL:** `https://www.example.com/about`\n- `https` – Protocol (how the browser communicates)\n- `www.example.com` – Domain (the website name)\n- `/about` – Path (the specific page or resource)",
    interviewAnswer:
      "A URL stands for Uniform Resource Locator. It is the address used to access a resource on the internet, typically containing a protocol, domain name, optional port, path, query parameters, and fragment.",
    followUpQuestions: [
      "What are the parts of a URL?",
      "What is the difference between URL and URI?",
      "What is the difference between HTTP and HTTPS?",
    ],
    practicalExample:
      "Identify the protocol, domain, path, and query parameters from these three URLs:\n```text\n1. https://codeverse.dev/interviews/react?level=easy\n2. https://api.example.com:8080/v1/users\n3. https://docs.mozilla.org/en-US/docs/Web/HTML#forms\n```\n**Hint:** `:8080` is the port, `?level=easy` is the query string, and `#forms` is the fragment.",
    quiz: {
      question: "What does URL stand for?",
      options: [
        "Uniform Resource Locator",
        "Universal Reference Link",
        "Unified Resource Language",
      ],
      correctIndex: 0,
      explanation: "URL stands for Uniform Resource Locator — the exact address used to locate resources on the web.",
    },
    answer:
      "URL stands for Uniform Resource Locator. It is the address used to locate a resource on the internet (e.g., `https://www.example.com/about` has protocol `https`, domain `www.example.com`, and path `/about`).",
  },
  {
    _id: "cv-web-internet-1",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is a Web Application?",
    question: "What is the difference between the Internet, a Website, and a Web Application?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "The **Internet** is the global network of connected computers. A **Website** is a collection of mostly informational pages (like a portfolio or blog). A **Web Application** is an interactive software program running in a browser where users perform actions and manipulate data (like Gmail, Jira, or Amazon).",
    gujaratiExplanation:
      "**Internet** એ દુનિયાભરના કમ્પ્યુટર્સનું નેટવર્ક છે. **Website** મુખ્યત્વે માહિતી બતાવે છે (જેમ કે Blog), જ્યારે **Web Application** interactive હોય છે જેમાં યુઝર ડેટા add, edit કે manage કરી શકે છે (જેમ કે Gmail અથવા Dashboard).",
    realLifeExample:
      "Think of a **road network** as the Internet, a **billboard/brochure** as a Website, and a **bank branch inside a browser** where you log in and transfer money as a Web Application.",
    interviewAnswer:
      "The Internet is the underlying global network infrastructure, a Website is a collection of web pages focused primarily on delivering content, and a Web Application is an interactive, database-backed software application accessed via a browser that supports user authentication, state changes, and business logic.",
    followUpQuestions: [
      "What is a Browser and how does it render pages?",
      "What is the difference between a Domain Name and Hosting?",
      "Can a website also contain web application features?",
    ],
    practicalExample:
      "Classify each of the following as a Website or a Web Application:\n```text\n1. A static company \"About Us\" brochure page\n2. Trello / Notion workspace\n3. Online banking portal\n4. Personal Markdown blog with no login\n```",
    quiz: {
      question: "Which of the following best describes a Web Application?",
      options: [
        "A static page that only displays text",
        "An interactive software app running in the browser with user actions and dynamic data",
        "A physical server rack in a data center",
      ],
      correctIndex: 1,
      explanation: "Web applications let users interact, authenticate, submit forms, and update dynamic data stored on servers.",
    },
    answer:
      "The Internet is the global network connecting devices. A Website primarily serves informational content, whereas a Web Application is interactive software running in a browser with authentication, state, and dynamic data.",
  },
  {
    _id: "cv-web-http-1",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is HTTP and HTTPS?",
    question: "What is HTTP and HTTPS? How do Client and Server communicate using Request and Response?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "HTTP (HyperText Transfer Protocol) is the set of rules browsers (clients) and servers use to exchange data. HTTPS is the secure version of HTTP that encrypts communication using TLS/SSL. Communication always follows a Request–Response cycle: the client sends a request and the server sends back a response with a status code and data.",
    gujaratiExplanation:
      "HTTP એ Client (Browser) અને Server વચ્ચે ડેટાની આપ-લે માટેના નિયમો છે. HTTPS તેનું સુરક્ષિત (Encrypted) રૂપ છે જે SSL/TLS વાપરે છે. Client Request મોકલે છે અને Server Status Code સાથે Response આપે છે.",
    realLifeExample:
      "Ordering at a restaurant: You (Client) send an order (HTTP Request) to the kitchen (Server). The kitchen prepares it and sends your dish (HTTP Response). HTTPS is like sending that order in a locked, tamper-proof box.",
    interviewAnswer:
      "HTTP is a stateless application-layer protocol for client-server communication over the web using request-response messages. HTTPS adds TLS encryption on top of HTTP to guarantee confidentiality, integrity, and server authentication via digital certificates.",
    followUpQuestions: [
      "What are common HTTP status codes (200, 201, 301, 400, 401, 403, 404, 500)?",
      "What is the difference between GET, POST, PUT, PATCH, and DELETE?",
      "What does it mean that HTTP is stateless?",
    ],
    practicalExample:
      "Inspect a typical HTTP request and response:\n```http\nGET /api/courses HTTP/1.1\nHost: api.codeverse.dev\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{ \"success\": true, \"data\": [] }\n```",
    quiz: {
      question: "What provides encryption in HTTPS?",
      options: ["DNS", "TLS / SSL", "JSON"],
      correctIndex: 1,
      explanation: "HTTPS uses TLS (formerly SSL) to encrypt data in transit between client and server.",
    },
    answer:
      "HTTP is a stateless client-server protocol for request-response data transfer. HTTPS wraps HTTP in TLS/SSL encryption so sensitive data cannot be eavesdropped or tampered with.",
  },
  {
    _id: "cv-web-dns-2",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is DNS?",
    question: "What is DNS and how does a domain name resolve to an IP address?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "DNS (Domain Name System) acts like the phonebook of the internet. Humans remember friendly domain names like `google.com`, while computers communicate using numeric IP addresses. DNS translates domain names into IP addresses.",
    gujaratiExplanation:
      "DNS એટલે Internet ની Phonebook. આપણે `google.com` જેવા નામો યાદ રાખીએ છીએ, પણ Computers IP Address સમજે છે. DNS Domain Name ને IP Address માં ફેરવે છે.",
    realLifeExample:
      "When you tap \"Mom\" in your phone contacts, your phone looks up her real phone number and dials it. Similarly, when you visit `github.com`, DNS looks up the server's IP address.",
    interviewAnswer:
      "DNS translates human-readable domain names into IP addresses. When a lookup happens, the browser checks local/OS caches first, then queries a recursive DNS resolver, which walks Root → TLD (.com) → Authoritative nameservers and caches the result based on its TTL.",
    followUpQuestions: [
      "What are A, AAAA, CNAME, MX, and TXT DNS records?",
      "What is DNS TTL and why does propagation take time?",
      "What is the difference between a recursive resolver and an authoritative nameserver?",
    ],
    practicalExample:
      "Run a quick DNS lookup from your terminal:\n```bash\nnslookup github.com\n# or\ndig github.com A +short\n```",
    quiz: {
      question: "What is the primary role of DNS?",
      options: [
        "Encrypt passwords in the database",
        "Translate domain names into IP addresses",
        "Style HTML pages in the browser",
      ],
      correctIndex: 1,
      explanation: "DNS resolves human-friendly domain names like example.com into routable IP addresses.",
    },
    answer:
      "DNS translates domain names to IP addresses by checking caches and querying recursive, root, TLD, and authoritative nameservers.",
  },
  {
    _id: "cv-web-rest-2",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is REST API?",
    question: "What is an API, REST API, and JSON?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "An **API** (Application Programming Interface) allows two software systems to communicate. A **REST API** is an architectural style that uses standard HTTP methods and resource-based URLs. **JSON** (JavaScript Object Notation) is the lightweight, human-readable text format most REST APIs use to send and receive data.",
    gujaratiExplanation:
      "**API** બે અલગ software ને એકબીજા સાથે વાત કરવાની સુવિધા આપે છે. **REST API** HTTP methods (GET, POST, PUT, DELETE) અને clean URLs વાપરે છે. **JSON** એ ડેટા મોકલવા-મેળવવા માટેનું સરળ key-value format છે.",
    realLifeExample:
      "In a restaurant, you are the Frontend, the kitchen is the Backend/Database, the **waiter is the API**, and the **order slip** written in a standard format is **JSON**.",
    interviewAnswer:
      "An API defines how software components interact. REST APIs model resources as nouns (e.g., `/users/42`), manipulate them using standard HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`), stay stateless, and typically exchange lightweight JSON payloads with meaningful HTTP status codes.",
    followUpQuestions: [
      "What makes an API truly RESTful (key constraints)?",
      "What is the difference between PUT and PATCH?",
      "When would you choose GraphQL or gRPC over REST?",
    ],
    practicalExample:
      "RESTful endpoints for a `tasks` resource with JSON response:\n```http\nGET    /api/tasks       -> List all tasks\nPOST   /api/tasks       -> Create a task\nPATCH  /api/tasks/101   -> Update part of task 101\nDELETE /api/tasks/101   -> Delete task 101\n```\n```json\n{\n  \"id\": 101,\n  \"title\": \"Practice REST APIs\",\n  \"completed\": false\n}\n```",
    quiz: {
      question: "Which HTTP method is best for partially updating an existing resource in a REST API?",
      options: ["GET", "PATCH", "DELETE"],
      correctIndex: 1,
      explanation: "PATCH performs partial updates to a resource, while PUT typically replaces the entire representation.",
    },
    answer:
      "An API enables communication between software systems. REST uses stateless HTTP methods on resource URLs, and JSON is the lightweight data exchange format.",
  },
  {
    _id: "cv-web-lifecycle-3",
    roadmapId: "web-fundamentals",
    category: "Web Fundamentals",
    subtopic: "What is Hosting?",
    question: "Walk through everything that happens when you type a URL in the browser and press Enter.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "Typing a URL triggers a chain of networking and rendering steps: URL parsing → DNS lookup → TCP 3-way handshake → TLS handshake (for HTTPS) → HTTP Request to the hosting server/CDN → Server processing & HTTP Response → Browser parses HTML/CSS/JS, builds DOM & CSSOM, runs layout/paint, and displays the page.",
    gujaratiExplanation:
      "જ્યારે તમે Browser માં URL લખીને Enter દબાવો છો ત્યારે: 1) DNS થી IP મળે છે, 2) TCP અને HTTPS (TLS) connection બને છે, 3) Server ને HTTP Request જાય છે અને HTML/CSS/JS Response આવે છે, 4) Browser DOM/CSSOM બનાવીને Page સ્ક્રીન પર Render કરે છે.",
    realLifeExample:
      "It is like ordering a flat-pack desk online: look up the store address (DNS), establish a verified phone line (TCP/TLS), place the order (HTTP Request), receive the parts from the nearest warehouse (CDN/Hosting Response), and assemble the desk in your room (Browser Rendering).",
    interviewAnswer:
      "First the browser parses the URL and checks caches/HSTS. Next, DNS resolves the host to an IP (often a CDN edge). The browser establishes a TCP connection (or QUIC for HTTP/3) and completes a TLS handshake for HTTPS. It sends the HTTP request; the server/load balancer returns HTML/assets. Finally, the browser constructs the DOM and CSSOM, combines them into a Render Tree, executes layout, paint, and compositing, and fetches deferred scripts and API data.",
    followUpQuestions: [
      "What is the Critical Rendering Path and how do you optimize it?",
      "What is the difference between a CDN, Load Balancer, and Origin Hosting Server?",
      "How do `defer` and `async` script tags affect HTML parsing?",
    ],
    practicalExample:
      "Open Chrome DevTools → **Network** tab → reload any site and inspect:\n```text\n1. Queueing & Stalled\n2. DNS Lookup\n3. Initial Connection & SSL (TLS)\n4. Waiting for server response (TTFB)\n5. Content Download\n```",
    quiz: {
      question: "Which step converts HTML and CSS into visible pixels after the response arrives?",
      options: [
        "DNS Resolution",
        "Critical Rendering Path (DOM + CSSOM → Render Tree → Layout → Paint)",
        "TCP 3-Way Handshake",
      ],
      correctIndex: 1,
      explanation: "The browser builds DOM and CSSOM, creates the Render Tree, computes Layout, and Paints pixels.",
    },
    answer:
      "URL parsing → DNS resolution → TCP/TLS handshake → HTTP request/response (CDN/origin server) → Critical Rendering Path (DOM, CSSOM, Render Tree, Layout, Paint, Composite).",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 2. HTML – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-html-structure-1",
    roadmapId: "html",
    category: "HTML",
    subtopic: "HTML introduction and document structure",
    question: "Explain HTML document structure, tags vs elements, attributes, headings, lists, and tables.",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "HTML (HyperText Markup Language) defines the structure of a webpage. A **tag** is the markup syntax like `<p>` or `</p>`. An **element** is the opening tag, content, and closing tag combined (`<p>Hello</p>`). **Attributes** give extra info on the opening tag (like `href`, `src`, `alt`).",
    gujaratiExplanation:
      "HTML વેબપેજનું માળખું (Structure) બનાવે છે. **Tag** એટલે `<p>` કે `</p>`, **Element** એટલે Tag + અંદરનો Content. **Attributes** tag ને વધારાની માહિતી આપે છે (જેમ કે `href`, `src`, `alt`).",
    realLifeExample:
      "HTML is the skeleton and bricks of a house — walls (sections), rooms (divs), doors (links), and labels (headings). CSS paints it and JavaScript powers the electricity.",
    interviewAnswer:
      "Every modern HTML document starts with `<!DOCTYPE html>`, wraps content in `<html lang=\"en\">`, puts metadata inside `<head>`, and visible content inside `<body>`. Elements consist of tags and content, configured via attributes; headings (`h1`–`h6`) establish hierarchy, lists (`ul`/`ol`) group items, and `table` structures tabular data with `thead`, `tbody`, `tr`, `th`, and `td`.",
    followUpQuestions: [
      "What is the purpose of `<!DOCTYPE html>`?",
      "What is the difference between block-level and inline elements?",
      "Why should there normally be only one `<h1>` per page?",
    ],
    practicalExample:
      "Minimal semantic HTML5 document structure:\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>CodeVerse</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>Start learning web development.</p>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n  </ul>\n</body>\n</html>\n```",
    quiz: {
      question: "Which part is an HTML attribute in `<a href=\"/about\">About</a>`?",
      options: ["<a>", "href=\"/about\"", "About"],
      correctIndex: 1,
      explanation: "Attributes live inside the opening tag as name/value pairs such as `href=\"/about\"`.",
    },
    answer:
      "HTML structures pages using `<!DOCTYPE html>`, `<html>`, `<head>`, and `<body>`. Tags define markup, elements include tags + content, and attributes add metadata/behavior.",
  },
  {
    _id: "cv-html-forms-1",
    roadmapId: "html",
    category: "HTML",
    subtopic: "Forms and Input Types",
    question: "How do HTML Forms and Input Types work for collecting and validating user data?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "HTML `<form>` collects user input and sends it to a server or JavaScript handler. Input types like `text`, `email`, `password`, `number`, `date`, `checkbox`, `radio`, and `file` give users proper keyboards and built-in validation.",
    gujaratiExplanation:
      "HTML `<form>` યુઝર પાસેથી ડેટા લેવા માટે વપરાય છે. `email`, `password`, `number`, `date`, `checkbox`, `radio` જેવા input types યોગ્ય keyboard અને basic validation આપે છે.",
    realLifeExample:
      "Just like a paper registration form has boxes for name, email, checkboxes for interests, and radio buttons for selecting one option, HTML forms organize digital inputs the same way.",
    interviewAnswer:
      "HTML forms group inputs using `<form action method>` and pair every input with a `<label for=\"id\">` for accessibility. HTML5 supports native validation via `required`, `minlength`, `maxlength`, `pattern`, and semantic input types (`email`, `url`, `number`), though server-side validation is always mandatory for security.",
    followUpQuestions: [
      "What is the difference between `name` and `id` attributes on an input?",
      "Why must radio buttons in a group share the same `name`?",
      "Is HTML5 client-side validation enough for security?",
    ],
    practicalExample:
      "Accessible registration form snippet:\n```html\n<form action=\"/api/register\" method=\"POST\">\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required />\n\n  <label for=\"pass\">Password</label>\n  <input id=\"pass\" name=\"password\" type=\"password\" minlength=\"8\" required />\n\n  <button type=\"submit\">Create Account</button>\n</form>\n```",
    quiz: {
      question: "Which attribute connects a `<label>` to its corresponding `<input>`?",
      options: ["label's `name` to input's `type`", "label's `for` to input's `id`", "label's `class` to input's `value`"],
      correctIndex: 1,
      explanation: "Matching `<label for=\"email\">` with `<input id=\"email\">` improves accessibility and click target size.",
    },
    answer:
      "HTML forms collect user input with typed controls (`email`, `password`, `radio`, `checkbox`, etc.), connected via `<label for>` and validated with native attributes before server-side verification.",
  },
  {
    _id: "cv-html-semantic-2",
    roadmapId: "html",
    category: "HTML",
    subtopic: "Semantic HTML",
    question: "What is Semantic HTML and key HTML5 features? How do they improve SEO Basics?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Semantic HTML uses meaningful tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) that describe what the content is, instead of generic `<div>` tags. HTML5 also added `<audio>`, `<video>`, `<canvas>`, `<svg>`, LocalStorage/SessionStorage, Geolocation, and semantic form inputs.",
    gujaratiExplanation:
      "Semantic HTML એટલે એવા tags વાપરવા જે content નો અર્થ સમજાવે — જેમ કે `<header>`, `<nav>`, `<main>`, `<footer>`. તેનાથી Google SEO અને Screen Readers બંનેને page સમજવામાં સરળતા રહે છે.",
    realLifeExample:
      "Reading a newspaper with clear headings, navigation index, sidebar, and main article is far easier than reading a giant page of unlabeled boxes.",
    interviewAnswer:
      "Semantic elements communicate document structure to browsers, search engine crawlers, and assistive technologies. Paired with HTML5 features like proper `<meta>` descriptions, Open Graph tags, descriptive `alt` text, and clean heading hierarchy, semantic HTML directly improves SEO, accessibility, and code maintainability.",
    followUpQuestions: [
      "When should you use `<article>` vs `<section>`?",
      "What is the difference between `localStorage`, `sessionStorage`, and cookies?",
      "Which meta tags matter most for SEO?",
    ],
    practicalExample:
      "Replace generic `div` layout with semantic HTML5:\n```html\n<header><nav aria-label=\"Main\">...</nav></header>\n<main>\n  <article>\n    <h1>Learn Semantic HTML</h1>\n    <p>Search engines love clear structure.</p>\n  </article>\n  <aside>Related Topics</aside>\n</main>\n<footer>© CodeVerse</footer>\n```",
    quiz: {
      question: "Which tag best wraps the primary unique content of a webpage?",
      options: ["<div>", "<main>", "<span>"],
      correctIndex: 1,
      explanation: "`<main>` identifies the dominant, unique content of the document body for accessibility and SEO.",
    },
    answer:
      "Semantic HTML uses tags like `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, and `<footer>` to convey meaning, boosting SEO, accessibility, and readability.",
  },
  {
    _id: "cv-html-a11y-3",
    roadmapId: "html",
    category: "HTML",
    subtopic: "Accessibility",
    question: "How do you build accessible (a11y) HTML and handle common HTML interview coding questions?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "Web Accessibility (a11y) ensures people with visual, motor, or cognitive disabilities can use your site via screen readers, keyboards, and assistive tech. Prefer native semantic elements first, then add ARIA roles/attributes (`aria-label`, `aria-expanded`, `aria-live`) only when native HTML isn't enough.",
    gujaratiExplanation:
      "Accessibility (a11y) નો અર્થ છે કે દરેક વ્યક્તિ (દૃષ્ટિહીન અથવા keyboard-only users સહિત) તમારી વેબસાઈટ સરળતાથી વાપરી શકે. Native semantic tags પ્રથમ વાપરો અને જરૂર પડે ત્યારે જ ARIA attributes વાપરો.",
    realLifeExample:
      "A building with ramps, braille elevator buttons, and clear signs helps wheelchair users, visually impaired visitors, and everyone else carrying luggage.",
    interviewAnswer:
      "The first rule of ARIA is not to use ARIA if a native HTML element provides the semantics and keyboard behavior (e.g., use `<button>`, not `<div onClick>`). I ensure logical heading order, visible focus outlines, proper color contrast (WCAG AA 4.5:1), descriptive `alt` text (empty `alt=\"\"` for decorative images), keyboard navigation (`Tab`, `Enter`, `Escape`), focus trapping inside modals, and `aria-live` regions for dynamic announcements.",
    followUpQuestions: [
      "What is the difference between `aria-label` and `aria-labelledby`?",
      "Why is `<div onclick>` worse than `<button>`?",
      "How does `tabindex=\"0\"` differ from `tabindex=\"-1\"`?",
    ],
    practicalExample:
      "Accessible accordion toggle button:\n```html\n<button\n  type=\"button\"\n  aria-expanded=\"false\"\n  aria-controls=\"answer-1\"\n>\n  What is Accessibility?\n</button>\n<div id=\"answer-1\" role=\"region\" hidden>\n  Ensuring everyone can use the web.\n</div>\n```",
    quiz: {
      question: "What should the `alt` attribute be for a purely decorative image?",
      options: ["Omit the `alt` attribute completely", "Use empty `alt=\"\"`", "Write `alt=\"image\"`"],
      correctIndex: 1,
      explanation: "An empty `alt=\"\"` tells screen readers to skip the decorative image instead of reading the filename.",
    },
    answer:
      "Build accessible HTML using native semantic controls, keyboard support, WCAG contrast, logical focus order, descriptive `alt` text, and ARIA attributes only where needed.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 3. CSS – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-css-boxmodel-1",
    roadmapId: "css",
    category: "CSS",
    subtopic: "Box Model",
    question: "What is CSS, the types of CSS, selectors, and the Box Model (margin vs padding)?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "CSS (Cascading Style Sheets) styles HTML elements. There are 3 types: **Inline**, **Internal** (`<style>`), and **External** (`.css` file — best practice). Every HTML element is a box with 4 layers: **Content → Padding → Border → Margin**. Padding is space *inside* the border; margin is space *outside* the border.",
    gujaratiExplanation:
      "CSS વેબપેજને સજાવવા (colors, layout, spacing) માટે વપરાય છે. તેના 3 પ્રકાર છે: Inline, Internal અને External. Box Model માં **Content, Padding (અંદરની જગ્યા), Border અને Margin (બહારની જગ્યા)** આવે છે.",
    realLifeExample:
      "Imagine a framed photo: the **photo** is Content, the **white mat inside the frame** is Padding, the **wooden frame** is Border, and the **gap between frames on the wall** is Margin.",
    interviewAnswer:
      "CSS separates presentation from structure using selectors (element, class, ID, attribute, combinators). External stylesheets are preferred for caching and maintainability. In the Box Model, always set `box-sizing: border-box` so padding and border are included inside an element's declared width and height rather than inflating it.",
    followUpQuestions: [
      "What is margin collapsing in CSS?",
      "What is the difference between `content-box` and `border-box`?",
      "Why is External CSS preferred over Inline CSS?",
    ],
    practicalExample:
      "Predict the total rendered width of `.card`:\n```css\n.card {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid #333;\n  box-sizing: border-box; /* Total width stays 300px! */\n}\n```",
    quiz: {
      question: "With `box-sizing: content-box`, what is the total width of a box with `width: 200px`, `padding: 10px`, and `border: 2px`?",
      options: ["200px", "212px", "224px"],
      correctIndex: 2,
      explanation: "Left & right padding (20px) + left & right border (4px) + content (200px) = 224px.",
    },
    answer:
      "CSS styles HTML via Inline, Internal, or External stylesheets. The Box Model contains Content, Padding (inner), Border, and Margin (outer); `box-sizing: border-box` keeps widths predictable.",
  },
  {
    _id: "cv-css-position-1",
    roadmapId: "css",
    category: "CSS",
    subtopic: "Position",
    question: "Explain CSS Display properties and Position values (static, relative, absolute, fixed, sticky).",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "`display` controls how an element flows (`block`, `inline`, `inline-block`, `flex`, `grid`, `none`). `position` controls how an element is placed: `static` (normal flow), `relative` (offset from itself), `absolute` (relative to nearest positioned ancestor), `fixed` (locked to viewport), and `sticky` (switches between relative and fixed on scroll).",
    gujaratiExplanation:
      "`display` નક્કી કરે છે કે element કેવી રીતે ગોઠવાય (`block`, `inline`, `flex`, `grid`). `position` નક્કી કરે છે કે element સ્ક્રીન પર ક્યાં રહે (`static`, `relative`, `absolute`, `fixed`, `sticky`).",
    realLifeExample:
      "`fixed` is like a floating WhatsApp support button pinned to the corner of your screen. `sticky` is like a table header that scrolls with the page until it hits the top edge and sticks there.",
    interviewAnswer:
      "`block` starts on a new line and accepts width/height; `inline` flows inside text and ignores width/height; `inline-block` does both. For positioning, `static` is default; `relative` stays in flow and creates a containing block for children; `absolute` leaves flow and anchors to the nearest non-static ancestor; `fixed` anchors to the viewport; and `sticky` toggles between relative and fixed within its scroll container.",
    followUpQuestions: [
      "What is the difference between `display: none` and `visibility: hidden`?",
      "Why might `position: sticky` fail to stick?",
      "What creates a new stacking context for `z-index`?",
    ],
    practicalExample:
      "Badge anchored to the top-right corner of a card:\n```css\n.card { position: relative; }\n.badge {\n  position: absolute;\n  top: -8px;\n  right: -8px;\n}\n```",
    quiz: {
      question: "Which `position` value removes an element from normal flow and positions it relative to the nearest non-static ancestor?",
      options: ["relative", "absolute", "sticky"],
      correctIndex: 1,
      explanation: "`position: absolute` takes the element out of document flow and anchors it to the nearest positioned ancestor.",
    },
    answer:
      "Display controls element box layout (`block`, `inline`, `inline-block`, `flex`, `grid`). Position values are `static`, `relative`, `absolute`, `fixed`, and `sticky`.",
  },
  {
    _id: "cv-css-layout-2",
    roadmapId: "css",
    category: "CSS",
    subtopic: "Flexbox",
    question: "Explain Flexbox vs CSS Grid, Media Queries, and Responsive Design.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Flexbox** is a 1D layout system (either a row OR a column). **CSS Grid** is a 2D layout system (rows AND columns together). **Media Queries** apply CSS rules conditionally based on screen width, height, or preferences so designs adapt smoothly across mobile, tablet, and desktop (Responsive Design).",
    gujaratiExplanation:
      "**Flexbox** 1-Dimensional છે (એક સમયે Row અથવા Column). **CSS Grid** 2-Dimensional છે (Row અને Column બંને સાથે). **Media Queries** screen size મુજબ styles બદલીને Responsive Design બનાવે છે.",
    realLifeExample:
      "Flexbox is like arranging books along **one shelf**. CSS Grid is like arranging photos inside a **full multi-row, multi-column album page**.",
    interviewAnswer:
      "I use Flexbox for component-level 1D alignment like navbars, toolbars, and centering, and CSS Grid for 2D macro layouts and responsive card grids (`repeat(auto-fit, minmax(250px, 1fr))`). I follow a mobile-first approach using fluid units (`rem`, `%`, `clamp()`), Flexbox/Grid wrapping, and `min-width` media queries.",
    followUpQuestions: [
      "What is the difference between `auto-fit` and `auto-fill` in CSS Grid?",
      "What does `flex: 1` expand to?",
      "What is the difference between `em`, `rem`, and `vw/vh`?",
    ],
    practicalExample:
      "Responsive card grid with zero media queries:\n```css\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1.5rem;\n}\n@media (min-width: 768px) {\n  .header { display: flex; justify-content: space-between; }\n}\n```",
    quiz: {
      question: "Which layout system is best suited for aligning items in both rows AND columns simultaneously?",
      options: ["Flexbox", "CSS Grid", "float"],
      correctIndex: 1,
      explanation: "CSS Grid is explicitly designed for 2-dimensional layouts (rows and columns).",
    },
    answer:
      "Flexbox handles 1D layouts (row or column), CSS Grid handles 2D layouts (rows and columns), and mobile-first media queries with fluid units enable responsive design.",
  },
  {
    _id: "cv-css-specificity-3",
    roadmapId: "css",
    category: "CSS",
    subtopic: "Specificity",
    question: "Explain CSS Specificity, Pseudo-classes vs Pseudo-elements, and performant Animations/Transitions.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "**Specificity** is the scoring formula browsers use when two CSS rules compete: Inline (1,0,0,0) > ID (0,1,0,0) > Class/Pseudo-class/Attribute (0,0,1,0) > Element/Pseudo-element (0,0,0,1). **Pseudo-classes** (`:hover`, `:focus`) target an element's state; **Pseudo-elements** (`::before`, `::after`) style virtual parts of an element. For smooth 60fps animations, animate `transform` and `opacity` instead of `top`/`width`.",
    gujaratiExplanation:
      "**Specificity** નક્કી કરે છે કે conflict હોય ત્યારે કઈ CSS જીતશે (Inline > ID > Class > Element). **Pseudo-class** (`:hover`) element ની સ્થિતિ બતાવે છે, જ્યારે **Pseudo-element** (`::before`) element ના ભાગને style કરે છે. Smooth animation માટે `transform` અને `opacity` વાપરો.",
    realLifeExample:
      "Specificity is like rank authority: a Direct Order (Inline) beats a Captain (ID), who beats a Sergeant (Class), who beats a General Notice (Element tag). Animating `transform` moves a painted sticker smoothly instead of re-measuring the whole wall.",
    interviewAnswer:
      "Browsers resolve conflicting declarations via origin/importance (`!important`, CSS `@layer`), specificity `(inline, ID, class/attr/pseudo-class, element/pseudo-element)`, and source order. Pseudo-classes match states (`:hover`, `:nth-child`), while pseudo-elements generate/target sub-parts (`::before`, `::placeholder`). For 60fps animations and transitions, animate compositor-only properties (`transform`, `opacity`) to avoid triggering expensive Layout/Reflow and Paint passes.",
    followUpQuestions: [
      "What is the specificity score of `#nav .item a:hover`?",
      "What is the difference between CSS `transition` and `@keyframes` animation?",
      "Why should you respect `prefers-reduced-motion`?",
    ],
    practicalExample:
      "GPU-accelerated hover lift with pseudo-element underline:\n```css\n.btn { position: relative; transition: transform 200ms ease; }\n.btn:hover { transform: translateY(-2px); }\n.btn::after {\n  content: \"\";\n  position: absolute; left: 0; bottom: -2px;\n  width: 100%; height: 2px;\n  transform: scaleX(0); transform-origin: left;\n  transition: transform 200ms ease;\n}\n.btn:hover::after { transform: scaleX(1); }\n```",
    quiz: {
      question: "Which CSS properties are best to animate for smooth 60fps performance without triggering layout reflow?",
      options: ["width and height", "top and left", "transform and opacity"],
      correctIndex: 2,
      explanation: "`transform` and `opacity` run on the GPU compositor thread without forcing layout recalculation.",
    },
    answer:
      "Specificity ranks Inline > ID > Class/Pseudo-class/Attribute > Element/Pseudo-element. Pseudo-classes select states (`:hover`), pseudo-elements target sub-parts (`::before`). Animate `transform` and `opacity` for 60fps performance.",
  },
];
