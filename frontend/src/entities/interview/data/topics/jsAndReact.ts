import type { StructuredInterviewQuestion } from "../../model/types";

export const jsAndReactQuestions: StructuredInterviewQuestion[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 4. JavaScript – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-js-vars-1",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Variables: var, let, const",
    question: "What is JavaScript and what is the difference between var, let, and const?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "JavaScript is the programming language that makes web pages interactive and also powers backends via Node.js. `var` is function-scoped and hoisted with `undefined`. `let` and `const` are block-scoped `{ }` and sit in the Temporal Dead Zone (TDZ) until initialized; `let` can be reassigned, while `const` cannot be reassigned.",
    gujaratiExplanation:
      "JavaScript વેબપેજને interactive બનાવે છે. `var` function-scoped છે અને re-declare થઈ શકે છે. `let` અને `const` block-scoped `{ }` છે; `let` ની value બદલી શકાય છે પણ `const` ની reference બદલી શકાતી નથી.",
    realLifeExample:
      "Think of `let` as a whiteboard (you can erase and write a new value) and `const` as a permanent marker label on a box (you cannot swap the box itself, though you can still update items inside an object/array box).",
    interviewAnswer:
      "`var` is function-scoped, allows redeclaration, and is hoisted initialized as `undefined`. `let` and `const` (ES6) are block-scoped, disallow redeclaration in the same scope, and are hoisted without initialization (Temporal Dead Zone). Prefer `const` by default and `let` only when reassignment is needed.",
    followUpQuestions: [
      "What is the Temporal Dead Zone (TDZ)?",
      "Can you mutate an object or array declared with `const`?",
      "Why do loops with `var` and `setTimeout` print the final value?",
    ],
    practicalExample:
      "Compare `var` vs `let` inside a block:\n```javascript\nif (true) {\n  var a = 1;\n  let b = 2;\n  const c = 3;\n}\nconsole.log(a); // 1 (leaks out of block)\n// console.log(b); // ReferenceError!\n// c = 10; // TypeError!\n```",
    quiz: {
      question: "What happens if you access a `let` variable before its declaration line?",
      options: [
        "It returns `undefined`",
        "It throws a `ReferenceError` (Temporal Dead Zone)",
        "It returns `null`",
      ],
      correctIndex: 1,
      explanation: "`let` and `const` are hoisted but uninitialized until execution reaches their declaration (TDZ).",
    },
    answer:
      "`var` is function-scoped and initialized as `undefined` when hoisted; `let` and `const` are block-scoped and stay in the TDZ. `const` prevents reassignment of the binding.",
  },
  {
    _id: "cv-js-types-1",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Data Types",
    question: "Explain JavaScript Data Types, Operators, Functions, Arrays, and Objects.",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "JavaScript has **7 Primitive types** (`string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`) copied by **value**, and **Non-Primitive (Reference) types** (`Object`, `Array`, `Function`) copied by **reference**. Use `===` (strict equality) to avoid unexpected type coercion.",
    gujaratiExplanation:
      "JavaScript માં 7 Primitive types છે (`string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`) જે value થી copy થાય છે, અને Reference types (`Object`, `Array`, `Function`) memory address (reference) થી copy થાય છે.",
    realLifeExample:
      "Copying a primitive is like photocopying a note — changing your copy doesn't change the original. Copying an object is like sharing a Google Doc link — editing through either link changes the same document.",
    interviewAnswer:
      "Primitives are immutable values stored by value, while objects/arrays/functions are mutable heap values passed by reference. Always use `===` over `==` to avoid implicit coercion bugs, and use `const` arrow/declaration functions, destructuring, and spread syntax for clean immutable updates.",
    followUpQuestions: [
      "What is the difference between `null` and `undefined`?",
      "Why does `typeof null` return `'object'`?",
      "How do shallow copy and deep copy differ for objects?",
    ],
    practicalExample:
      "Value vs Reference copy:\n```javascript\nlet x = 10; let y = x; y = 20;\nconsole.log(x); // 10\n\nconst user1 = { name: \"Aarav\" };\nconst user2 = user1;\nuser2.name = \"Riya\";\nconsole.log(user1.name); // \"Riya\" (same reference!)\n```",
    quiz: {
      question: "Which of the following is NOT a JavaScript primitive data type?",
      options: ["Symbol", "Array", "BigInt"],
      correctIndex: 1,
      explanation: "Arrays are specialized objects (reference types), not primitives.",
    },
    answer:
      "Primitives (7 types) are immutable and copied by value; Objects/Arrays/Functions are mutable and copied by reference. Use `===` to prevent implicit type coercion.",
  },
  {
    _id: "cv-js-methods-1",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Array Methods",
    question: "Explain the most important Array Methods (map, filter, reduce, slice vs splice) and String Methods.",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "`map()` transforms every item and returns a new array of the same length. `filter()` keeps items matching a condition. `reduce()` combines all items into a single value. `slice()` copies part of an array *without* mutating it, while `splice()` *mutates* the original array.",
    gujaratiExplanation:
      "`map()` દરેક item બદલીને નવી array આપે છે. `filter()` શરત મુજબ items પસંદ કરે છે. `reduce()` આખી array ને એક value માં ફેરવે છે. `slice()` original array નથી બદલતી, પણ `splice()` બદલી નાખે છે.",
    realLifeExample:
      "On a basket of fruit: `map` peels each fruit, `filter` picks only ripe ones, and `reduce` calculates the total price of the basket.",
    interviewAnswer:
      "`map`, `filter`, and `reduce` are non-mutating higher-order array methods central to functional JS and React rendering. Unlike `forEach` (returns `undefined`), `map`/`filter` return new arrays for chaining. For strings, methods like `split`, `trim`, `slice`, `includes`, `replaceAll`, and template literals are used daily.",
    followUpQuestions: [
      "What is the difference between `forEach()` and `map()`?",
      "What is the difference between `find()` and `filter()`?",
      "How does `Array.prototype.sort()` behave on numbers without a comparator?",
    ],
    practicalExample:
      "Calculate total value of in-stock items:\n```javascript\nconst items = [\n  { name: \"Book\", price: 300, inStock: true },\n  { name: \"Pen\", price: 20, inStock: false },\n  { name: \"Bag\", price: 1200, inStock: true },\n];\nconst total = items\n  .filter((i) => i.inStock)\n  .reduce((sum, i) => sum + i.price, 0); // 1500\n```",
    quiz: {
      question: "Which array method mutates the original array?",
      options: ["slice()", "map()", "splice()"],
      correctIndex: 2,
      explanation: "`splice()` adds, removes, or replaces elements directly inside the original array.",
    },
    answer:
      "`map` transforms, `filter` selects, `reduce` aggregates (all non-mutating). `slice` copies without mutation; `splice` mutates the original array.",
  },
  {
    _id: "cv-js-closures-2",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Closures",
    question: "Explain Scope, Hoisting, and Closures in JavaScript.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Scope** defines where variables are accessible (Global, Function, Block). **Hoisting** moves declarations to the top of their scope during the memory creation phase. A **Closure** is created when an inner function remembers and keeps access to its outer function's variables *even after the outer function has finished executing*.",
    gujaratiExplanation:
      "**Closure** એટલે એક inner function જે પોતાના outer function ના variables ને યાદ રાખે છે, ભલે outer function execute થઈને પૂરું થઈ ગયું હોય. આ data privacy અને memoization માટે ખૂબ ઉપયોગી છે.",
    realLifeExample:
      "A closure is like a backpack carried by a function: when the inner function leaves its birthplace (outer function), it packs the outer variables it needs inside its backpack.",
    interviewAnswer:
      "A closure is the combination of a function bundled with references to its lexical environment. Because JavaScript uses lexical scoping, inner functions retain live references to outer variables even after the outer call frame pops off the stack. Closures power private state, factory functions, debouncing, throttling, currying, and React hooks.",
    followUpQuestions: [
      "What are practical real-world use cases of closures?",
      "Can closures cause memory leaks?",
      "What is the output of a `for (var i = 0; i < 3; i++) setTimeout(...)` loop and how do you fix it?",
    ],
    practicalExample:
      "Private counter factory using closure:\n```javascript\nfunction createCounter() {\n  let count = 0;\n  return {\n    inc: () => ++count,\n    get: () => count,\n  };\n}\nconst counter = createCounter();\nconsole.log(counter.inc()); // 1\nconsole.log(counter.inc()); // 2\n```",
    quiz: {
      question: "What does a closure remember?",
      options: [
        "Only global variables",
        "Its lexical environment (variables from outer scopes)",
        "Only the function's return value",
      ],
      correctIndex: 1,
      explanation: "Closures capture live references to variables in their enclosing lexical scope.",
    },
    answer:
      "Closures allow an inner function to retain access to its lexical outer scope even after the outer function has returned — enabling private state, debouncing, and currying.",
  },
  {
    _id: "cv-js-this-2",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "this Keyword",
    question: "Explain the `this` keyword and call, apply, and bind methods.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "`this` refers to the object executing the current function — determined at *call time* for normal functions, and inherited *lexically* from the outer scope for arrow functions. `call()` invokes immediately with comma-separated args, `apply()` invokes immediately with an args array, and `bind()` returns a *new function* with `this` permanently bound.",
    gujaratiExplanation:
      "`this` એ object બતાવે છે જે function ને call કરી રહ્યો છે. Arrow function પોતાનો `this` નથી બનાવતું. `call` અને `apply` તરત function ચલાવે છે (args અલગ vs array), જ્યારે `bind` નવું bound function return કરે છે.",
    realLifeExample:
      "`call` is calling a friend and saying arguments one by one. `apply` is sending all arguments in one envelope (array). `bind` is saving their contact speed-dial so you can call them later with the same context.",
    interviewAnswer:
      "The value of `this` follows 4 binding rules: `new` binding, explicit (`call`/`apply`/`bind`), implicit (`obj.fn()`), and default (`undefined` in strict mode or global object). Arrow functions have no own `this` and capture it lexically. `call`/`apply` invoke immediately while `bind` returns a reusable bound copy.",
    followUpQuestions: [
      "Why shouldn't arrow functions be used as object methods when accessing `this`?",
      "How would you polyfill `Function.prototype.bind`?",
      "What happens to `this` when a method is passed directly as a callback?",
    ],
    practicalExample:
      "Explicit binding with `call`, `apply`, and `bind`:\n```javascript\nfunction greet(city, role) {\n  return `${this.name} (${role}) from ${city}`;\n}\nconst user = { name: \"Priya\" };\n\ngreet.call(user, \"Ahmedabad\", \"Dev\");\ngreet.apply(user, [\"Surat\", \"Lead\"]);\nconst bound = greet.bind(user, \"Rajkot\");\nconsole.log(bound(\"Mentor\"));\n```",
    quiz: {
      question: "Which method returns a new function with `this` bound WITHOUT invoking it immediately?",
      options: ["call()", "apply()", "bind()"],
      correctIndex: 2,
      explanation: "`bind()` returns a new function permanently bound to the specified `this` value.",
    },
    answer:
      "Normal functions determine `this` at call time; arrow functions inherit it lexically. `call` (list) and `apply` (array) invoke immediately; `bind` returns a bound function.",
  },
  {
    _id: "cv-js-events-2",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Event Bubbling and Delegation",
    question: "Explain DOM Manipulation, Event Bubbling, Event Capturing, and Event Delegation.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "**Event Bubbling** means when an event occurs on a child element, it bubbles upward through its ancestors (`button → div → body → document`). **Event Delegation** uses bubbling to attach a *single* event listener to a parent container instead of hundreds of listeners on individual children.",
    gujaratiExplanation:
      "**Event Bubbling** એટલે child પર click કરો તો event ધીમે ધીમે parent સુધી ઉપર જાય છે. **Event Delegation** એટલે દરેક child પર અલગ listener લગાવવાને બદલે ફક્ત parent પર એક જ listener લગાવીને `event.target` થી handle કરવું.",
    realLifeExample:
      "Instead of placing a separate receptionist at every apartment door (100 listeners), you place one receptionist at the building lobby (1 parent listener) who checks which apartment a visitor is going to.",
    interviewAnswer:
      "DOM events propagate in 3 phases: Capturing (window → target), Target, and Bubbling (target → window). Event Delegation leverages bubbling by registering one listener on a common ancestor and checking `event.target.closest(...)`. This reduces memory usage and automatically handles dynamically added child elements.",
    followUpQuestions: [
      "What is the difference between `event.target` and `event.currentTarget`?",
      "What does `event.stopPropagation()` do vs `event.preventDefault()`?",
      "Which DOM events do NOT bubble (e.g., `focus`, `blur`)?",
    ],
    practicalExample:
      "Delegate clicks for any dynamic list item:\n```javascript\ndocument.querySelector(\"#todo-list\").addEventListener(\"click\", (e) => {\n  const item = e.target.closest(\"li[data-id]\");\n  if (!item) return;\n  console.log(\"Clicked item:\", item.dataset.id);\n});\n```",
    quiz: {
      question: "What is the main advantage of Event Delegation?",
      options: [
        "It stops all events from firing",
        "One parent listener handles many (including dynamic) child elements efficiently",
        "It replaces CSS hover effects",
      ],
      correctIndex: 1,
      explanation: "Event Delegation saves memory and automatically covers newly inserted child nodes.",
    },
    answer:
      "Event Bubbling propagates events from target up to ancestors. Event Delegation attaches one listener on a parent and inspects `event.target.closest()` for efficiency and dynamic children.",
  },
  {
    _id: "cv-js-eventloop-3",
    roadmapId: "javascript",
    category: "JavaScript",
    subtopic: "Event Loop",
    question: "Explain Promises, Async/Await, Fetch API, and the JavaScript Event Loop internally.",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "JavaScript is single-threaded with one **Call Stack**. Slow tasks (timers, `fetch`, I/O) are offloaded to **Web APIs**. When done, callbacks queue up in either the **Microtask Queue** (Promises, `queueMicrotask` — *higher priority*) or the **Macrotask / Callback Queue** (`setTimeout`, `setInterval`). The **Event Loop** runs whenever the Call Stack is empty, draining ALL microtasks before taking the next macrotask.",
    gujaratiExplanation:
      "JavaScript single-threaded છે. `fetch` અને `setTimeout` જેવા કામ Web APIs સંભાળે છે. પૂરા થાય ત્યારે Promise callbacks **Microtask Queue** (high priority) માં અને `setTimeout` **Macrotask Queue** માં જાય છે. Call Stack ખાલી થતાં Event Loop પહેલા બધા microtasks ચલાવે છે.",
    realLifeExample:
      "A chef (Call Stack) processes orders. VIP priority tickets (Microtasks / Promises) are always completed before the next regular ticket (Macrotask / `setTimeout`) whenever the stove is free.",
    interviewAnswer:
      "The Event Loop coordinates the Call Stack, Web APIs, Microtask Queue, and Macrotask Queue. Whenever the Call Stack becomes empty, the Event Loop first drains the entire Microtask Queue (Promise `.then`, `await` continuations, `MutationObserver`) — including newly queued microtasks — and only then dequeues one Macrotask (e.g., `setTimeout`, UI events), allowing rendering frames between ticks. `async/await` is clean syntactic sugar over Promises.",
    followUpQuestions: [
      "What is the difference between `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`?",
      "What causes microtask starvation?",
      "How do you cancel an in-flight `fetch()` request using `AbortController`?",
    ],
    practicalExample:
      "Predict the exact console output order:\n```javascript\nconsole.log(\"1\");\nsetTimeout(() => console.log(\"2\"), 0);\nPromise.resolve().then(() => console.log(\"3\"));\nconsole.log(\"4\");\n// Output: 1, 4, 3, 2 (Microtask runs before Macrotask!)\n```",
    quiz: {
      question: "Which queue has higher priority in the JavaScript Event Loop?",
      options: [
        "Macrotask Queue (`setTimeout`)",
        "Microtask Queue (`Promise.then`)",
        "Both run in random order",
      ],
      correctIndex: 1,
      explanation: "All pending microtasks are completely drained before the next macrotask executes.",
    },
    answer:
      "Call Stack runs sync code; Web APIs handle async ops. Event Loop drains the entire Microtask Queue (Promises/await) before executing the next Macrotask (`setTimeout`).",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 5. React.js – Beginner to Advanced
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-react-basics-1",
    roadmapId: "react",
    category: "React.js",
    subtopic: "What is React?",
    question: "What is React, why do we use it, and what are Components and JSX?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "React is a JavaScript library for building fast, interactive user interfaces using reusable **Components**. It uses a **Virtual DOM** to update only what changed. **JSX** is a syntax extension that lets you write HTML-like UI inside JavaScript, which Babel/Vite compiles to JS calls.",
    gujaratiExplanation:
      "React એ reusable **Components** ની મદદથી UI બનાવવા માટેની JavaScript library છે. **Virtual DOM** ને કારણે ફક્ત બદલાયેલો ભાગ જ update થાય છે. **JSX** તમને JavaScript ની અંદર HTML જેવો code લખવા દે છે.",
    realLifeExample:
      "React components are like Lego bricks: build a Button, Card, or Navbar brick once and snap them together anywhere across your app.",
    interviewAnswer:
      "React is a declarative, component-based UI library. Instead of manually mutating the DOM, developers describe UI as a function of state. React builds a lightweight Virtual DOM tree, diffs it against the previous tree (reconciliation), and batches minimal real DOM updates.",
    followUpQuestions: [
      "What is the difference between a Library and a Framework?",
      "Why can't browsers execute JSX directly?",
      "What is the purpose of React Fragments (`<>...</>`)?",
    ],
    practicalExample:
      "Reusable functional component using JSX:\n```jsx\nfunction WelcomeCard({ name }) {\n  return (\n    <div className=\"card\">\n      <h2>Welcome, {name}!</h2>\n    </div>\n  );\n}\n```",
    quiz: {
      question: "What compiles JSX into standard JavaScript before it runs in the browser?",
      options: ["The browser's CSS engine", "A transpiler like Babel / SWC / esbuild", "MongoDB"],
      correctIndex: 1,
      explanation: "Build tools transpile JSX into `jsx()` / `React.createElement()` calls understood by JS engines.",
    },
    answer:
      "React is a declarative component-based UI library powered by Virtual DOM reconciliation. JSX lets you write UI markup inside JS and compiles to JS function calls.",
  },
  {
    _id: "cv-react-props-state-1",
    roadmapId: "react",
    category: "React.js",
    subtopic: "Props",
    question: "Explain Props vs State, Conditional Rendering, and Lists & Keys in React.",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "**Props** are read-only inputs passed from parent to child. **State** is internal, mutable data managed inside a component that triggers a re-render when updated. **Keys** uniquely identify list items so React efficiently tracks inserts, deletes, and reorders.",
    gujaratiExplanation:
      "**Props** parent પાસેથી child ને મળતો read-only ડેટા છે. **State** component નો પોતાનો ડેટા છે, જે બદલાતાં UI re-render થાય છે. List render કરતી વખતે દરેક item ને unique **`key`** આપવી જરૂરી છે.",
    realLifeExample:
      "Think of a component as a TV: **Props** are the broadcast signal sent from outside (read-only to the screen); **State** is the TV's own volume and brightness settings.",
    interviewAnswer:
      "Props flow downward (unidirectional data flow) and are immutable inside the receiver. State is local to a component and updated via setter functions to trigger re-renders. For lists, use stable unique IDs as `key` props instead of array indices so React avoids mismatched state bugs when lists reorder.",
    followUpQuestions: [
      "Why is using the array index as a React `key` dangerous?",
      "What is prop drilling and how do you solve it?",
      "Why should you never mutate state directly (e.g., `state.push()`)?",
    ],
    practicalExample:
      "List rendering with stable keys & conditional rendering:\n```jsx\nfunction TodoList({ items }) {\n  if (items.length === 0) return <p>No tasks yet.</p>;\n  return (\n    <ul>\n      {items.map((item) => (\n        <li key={item.id}>{item.title}</li>\n      ))}\n    </ul>\n  );\n}\n```",
    quiz: {
      question: "Why should we avoid using array index as `key` in dynamic lists?",
      options: [
        "JavaScript throws a syntax error",
        "Reordering/deleting items can mismatch component state and DOM nodes",
        "Indexes make CSS fail",
      ],
      correctIndex: 1,
      explanation: "When list items shift positions, index keys confuse React's reconciliation of item state.",
    },
    answer:
      "Props are read-only parent inputs; State is local mutable data that triggers re-renders. Use stable unique IDs as `key` props in dynamic lists.",
  },
  {
    _id: "cv-react-hooks-2",
    roadmapId: "react",
    category: "React.js",
    subtopic: "useEffect",
    question: "Explain core React Hooks: useState, useEffect, and useRef.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "`useState` stores reactive state and triggers re-renders on update. `useEffect` synchronizes a component with external systems (API calls, subscriptions, timers) and runs after paint. `useRef` stores a mutable value (or DOM node reference) across renders *without* triggering re-renders.",
    gujaratiExplanation:
      "`useState` UI update થાય તેવો state રાખે છે. `useEffect` API call, timer કે event listener જેવા side effects ચલાવે છે (અને cleanup કરે છે). `useRef` value કે DOM element સાચવે છે પણ re-render નથી કરાવતું.",
    realLifeExample:
      "`useState` is a digital scoreboard that updates the screen immediately. `useRef` is a sticky note in your pocket — you can update it silently without announcing it to the whole room.",
    interviewAnswer:
      "`useState` triggers batched re-renders (use functional updater `prev => prev + 1` for updates depending on previous state). `useEffect` runs post-render based on its dependency array (`[]` once on mount, `[id]` on change) and must return a cleanup function for timers/listeners/AbortControllers to avoid leaks and race conditions. `useRef` persists mutable values and DOM handles across renders with zero re-renders.",
    followUpQuestions: [
      "What happens if you omit the dependency array in `useEffect`?",
      "Why does `useEffect` run twice in React StrictMode during development?",
      "How do you prevent stale closures inside `useEffect`?",
    ],
    practicalExample:
      "Fetch with cleanup & focus input using `useRef`:\n```jsx\nuseEffect(() => {\n  const controller = new AbortController();\n  fetch(\"/api/user\", { signal: controller.signal })\n    .then((r) => r.json())\n    .then(setUser);\n  return () => controller.abort();\n}, []);\n```",
    quiz: {
      question: "Updating which hook's `.current` property does NOT trigger a re-render?",
      options: ["useState", "useReducer", "useRef"],
      correctIndex: 2,
      explanation: "Mutating `ref.current` persists the value across renders without scheduling a re-render.",
    },
    answer:
      "`useState` manages reactive UI state, `useEffect` handles side effects with cleanup and dependency arrays, and `useRef` persists DOM/mutable values without re-rendering.",
  },
  {
    _id: "cv-react-memo-2",
    roadmapId: "react",
    category: "React.js",
    subtopic: "useMemo",
    question: "What is the difference between useMemo and useCallback?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "`useMemo` caches the **computed result** of an expensive function. `useCallback` caches the **function reference itself** so child components wrapped in `React.memo` don't unnecessarily re-render when receiving that callback as a prop.",
    gujaratiExplanation:
      "`useMemo` કોઈ ભારે calculation નું **result** યાદ રાખે છે. `useCallback` **function નો reference** યાદ રાખે છે જેથી `React.memo` child component વારંવાર re-render ન થાય.",
    realLifeExample:
      "`useMemo` is keeping a written answer to `2345 × 6789` so you don't recalculate it. `useCallback` is handing your colleague the *exact same business card* instead of printing a new copy every meeting.",
    interviewAnswer:
      "`useMemo(() => fn(a), [a])` memoizes a derived value; `useCallback(fn, [a])` memoizes a function identity (equivalent to `useMemo(() => fn, [a])`). Neither should be spammed everywhere because comparison and memory allocation have overhead — use them for genuinely expensive calculations or stabilizing references passed to memoized children / hook dependency arrays.",
    followUpQuestions: [
      "What does `React.memo` do and when does it fail?",
      "When can `useMemo` actually hurt performance?",
      "Does the React Compiler reduce the need for manual memoization?",
    ],
    practicalExample:
      "Memoizing a filtered list and callback:\n```jsx\nconst visibleItems = useMemo(\n  () => items.filter((i) => i.name.includes(query)),\n  [items, query]\n);\nconst handleSelect = useCallback((id) => {\n  setSelectedId(id);\n}, []);\n```",
    quiz: {
      question: "Which hook caches the *result* of a calculation rather than the function itself?",
      options: ["useCallback", "useMemo", "useEffect"],
      correctIndex: 1,
      explanation: "`useMemo` executes the function and caches its returned value until dependencies change.",
    },
    answer:
      "`useMemo` memoizes a computed value; `useCallback` memoizes a function reference — both recompute only when dependencies change.",
  },
  {
    _id: "cv-react-state-2",
    roadmapId: "react",
    category: "React.js",
    subtopic: "Redux Toolkit",
    question: "Explain Controlled vs Uncontrolled Components, Context API vs Redux Toolkit, and Custom Hooks.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "In a **Controlled** form input, React state is the single source of truth (`value` + `onChange`). In an **Uncontrolled** input, the DOM holds the value (read with `useRef`). **Context API** shares low-frequency global data (theme/auth). **Redux Toolkit** handles complex, high-frequency global state cleanly with slices. **Custom Hooks** (`useFetch`, `useDebounce`) reuse stateful logic across components.",
    gujaratiExplanation:
      "**Controlled** input માં value React state સંભાળે છે; **Uncontrolled** માં DOM (`useRef`) સંભાળે છે. **Context API** theme/auth જેવા ઓછા બદલાતા data માટે અને **Redux Toolkit** complex global state માટે ઉત્તમ છે. **Custom Hooks** logic ફરી વાપરવા માટે બને છે.",
    realLifeExample:
      "Context is a school intercom announcement (everyone listening reacts). Redux Toolkit is a targeted notification system (only components subscribed to that exact slice update).",
    interviewAnswer:
      "Controlled components offer instant validation and predictable state; uncontrolled components (or React Hook Form) minimize re-renders on huge forms. Context API works well for low-churn values like theme/locale/auth, whereas Redux Toolkit shines for complex client state with DevTools, normalized updates, and selective subscriptions. Custom hooks extract reusable stateful behavior cleanly.",
    followUpQuestions: [
      "What is Redux Toolkit's `createSlice` and how does Immer let you write 'mutating' code?",
      "When should you use server-state tools like TanStack Query instead of Redux?",
      "What are the two Rules of Hooks?",
    ],
    practicalExample:
      "Reusable custom hook `useDebounce`:\n```jsx\nfunction useDebounce(value, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(t);\n  }, [value, delay]);\n  return debounced;\n}\n```",
    quiz: {
      question: "In a Controlled React input, what holds the current value of the input?",
      options: ["A CSS variable", "React state", "localStorage automatically"],
      correctIndex: 1,
      explanation: "Controlled inputs bind `value={state}` and update it through `onChange`.",
    },
    answer:
      "Controlled inputs use React state; uncontrolled use DOM refs. Context fits low-frequency data; Redux Toolkit scales complex state; Custom Hooks encapsulate reusable stateful logic.",
  },
  {
    _id: "cv-react-perf-3",
    roadmapId: "react",
    category: "React.js",
    subtopic: "Performance Optimization",
    question: "How do you optimize a large React application?",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "Measure first with React DevTools Profiler and Lighthouse. Then apply targeted optimizations: **code splitting** (`React.lazy` + `Suspense`), **state colocation** (push state down), **list virtualization** (render only visible rows), **API caching** (React Query), **debouncing**, and selective memoization (`React.memo`, `useMemo`, `useCallback`).",
    gujaratiExplanation:
      "મોટી React app optimize કરવા પહેલા React DevTools Profiler થી bottleneck શોધો. પછી Code Splitting (`React.lazy`), List Virtualization, State Colocation, Debouncing, API Caching અને જરૂરિયાત મુજબ `memo`/`useMemo`/`useCallback` વાપરો.",
    realLifeExample:
      "If a 10,000-row spreadsheet only shows 25 rows on screen, virtualization renders only those 25 rows instead of forcing the browser to build 10,000 heavy boxes.",
    interviewAnswer:
      "I follow a measure-first strategy: (1) Bundle size via route-based code splitting (`React.lazy`), tree-shaking, and bundle analyzer; (2) Render efficiency via colocating state, splitting contexts, memoizing expensive subtrees, and using `useTransition` for non-urgent updates; (3) Large lists via virtualization (`@tanstack/react-virtual`); (4) Network via TanStack Query caching, request deduplication, pagination, and aborting stale fetches.",
    followUpQuestions: [
      "How does React 18's `useTransition` keep typing responsive during heavy filtering?",
      "Why can putting everything in a single Context cause performance issues?",
      "How do you diagnose unnecessary re-renders in React DevTools?",
    ],
    practicalExample:
      "Route-level code splitting:\n```jsx\nconst AdminModule = lazy(() => import(\"./modules/admin\"));\n\n<Suspense fallback={<Spinner />}>\n  <AdminModule />\n</Suspense>\n```",
    quiz: {
      question: "Which technique prevents rendering 10,000 DOM nodes for a scrollable table?",
      options: ["Using inline CSS", "List virtualization / windowing", "Putting data in localStorage"],
      correctIndex: 1,
      explanation: "Virtualization renders only the visible viewport rows plus a small overscan buffer.",
    },
    answer:
      "Profile first, then optimize bundles (code splitting), renders (state colocation, virtualization, `useTransition`, targeted memoization), and data fetching (caching, pagination, debouncing).",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 6. TypeScript
  // ───────────────────────────────────────────────────────────────────────────
  {
    _id: "cv-ts-intro-1",
    roadmapId: "typescript",
    category: "TypeScript",
    subtopic: "Introduction to TypeScript",
    question: "What is TypeScript and why should you use it over plain JavaScript?",
    difficulty: "easy",
    isStructured: true,
    simpleExplanation:
      "TypeScript is a strongly typed superset of JavaScript created by Microsoft. It adds optional static types that catch bugs *at compile time* (in your editor) before the code ever reaches users. It compiles down to plain JavaScript so browsers and Node.js run it normally.",
    gujaratiExplanation:
      "TypeScript એ JavaScript નું type-safe રૂપ છે. તે કોડ ચલાવતા પહેલા જ (compile time પર) errors પકડી લે છે અને VS Code માં શાનદાર autocomplete આપે છે. અંતે તે સાદી JavaScript માં compile થાય છે.",
    realLifeExample:
      "Plain JS is driving without guardrails — you discover a mistake when you crash (runtime). TypeScript is having lane-assist and warning sensors before you drift off the road (compile time).",
    interviewAnswer:
      "TypeScript adds static type checking, interfaces, generics, and IDE refactoring safety on top of JavaScript. Because types are erased during compilation, there is zero runtime performance overhead while significantly reducing null/undefined and shape-mismatch bugs in team codebases.",
    followUpQuestions: [
      "What is the difference between `any`, `unknown`, and `never`?",
      "Does TypeScript exist at runtime in the browser?",
      "What is type inference?",
    ],
    practicalExample:
      "Catching a typo before running the code:\n```typescript\ninterface User { id: number; name: string; }\nfunction printUser(user: User) {\n  // TypeScript flags `user.nmae` immediately!\n  console.log(user.name.toUpperCase());\n}\n```",
    quiz: {
      question: "When does TypeScript perform its type checking?",
      options: ["At compile time (before runtime)", "Only inside MongoDB", "Only after the user clicks a button"],
      correctIndex: 0,
      explanation: "TypeScript checks types statically during development/build and erases them in output JS.",
    },
    answer:
      "TypeScript is a typed superset of JavaScript that catches bugs at compile time, boosts autocomplete/refactoring, and compiles to plain JS with zero runtime overhead.",
  },
  {
    _id: "cv-ts-types-2",
    roadmapId: "typescript",
    category: "TypeScript",
    subtopic: "Types and Interfaces",
    question: "Explain Types vs Interfaces, Type Aliases, Union Types, and Enums.",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "Both `type` and `interface` define object shapes. Use `interface` for extensible object contracts (supports declaration merging). Use `type` aliases for **unions** (`\"easy\" | \"medium\" | \"hard\"`), primitives, tuples, and intersections. **Enums** define named constant sets (though string union types are often preferred for zero runtime output).",
    gujaratiExplanation:
      "`interface` અને `type` બંને object નો આકાર નક્કી કરે છે. `interface` extend/merge કરી શકાય છે, જ્યારે `type` Unions (`\"easy\" | \"hard\"`), tuples અને complex types માટે શ્રેષ્ઠ છે.",
    realLifeExample:
      "A Union Type `\"idle\" | \"loading\" | \"success\" | \"error\"` is like a traffic light — it can only be one of those exact allowed states, never `\"purple\"`.",
    interviewAnswer:
      "Interfaces are ideal for object/class contracts and support declaration merging and `extends`. Type aliases are more expressive — handling unions, discriminated unions, mapped types, and conditional types. String literal unions are generally preferred over traditional `enum`s because they produce zero extra JavaScript and narrow cleanly.",
    followUpQuestions: [
      "What is a discriminated union and why is it powerful?",
      "What is the difference between `extends` and `&` (intersection)?",
      "Why do some teams prefer `as const` objects over `enum`?",
    ],
    practicalExample:
      "Discriminated union for API state:\n```typescript\ntype ApiState<T> =\n  | { status: \"loading\" }\n  | { status: \"error\"; message: string }\n  | { status: \"success\"; data: T };\n```",
    quiz: {
      question: "Which construct allows defining a Union Type like `'easy' | 'medium' | 'hard'`?",
      options: ["type alias", "interface", "class"],
      correctIndex: 0,
      explanation: "Only `type` aliases can represent union types directly.",
    },
    answer:
      "Use `interface` for extendable object contracts and declaration merging; use `type` for unions, intersections, and mapped types. Prefer string unions over enums when possible.",
  },
  {
    _id: "cv-ts-react-2",
    roadmapId: "typescript",
    category: "TypeScript",
    subtopic: "TypeScript with React",
    question: "How do you properly use TypeScript with React (props, state, events, and refs)?",
    difficulty: "medium",
    isStructured: true,
    simpleExplanation:
      "In React + TypeScript, define an `interface` for component props, pass generic types to hooks (`useState<User | null>(null)`, `useRef<HTMLInputElement>(null)`), and type event handlers (`React.ChangeEvent<HTMLInputElement>`, `React.FormEvent`).",
    gujaratiExplanation:
      "React + TypeScript માં props માટે `interface` બનાવો, hooks માં generics વાપરો (`useState<User | null>(null)`), અને events માટે `React.ChangeEvent<HTMLInputElement>` જેવા types આપો.",
    realLifeExample:
      "Typing component props is like labeling socket shapes on a power board — wrong props simply won't plug in!",
    interviewAnswer:
      "I type component props explicitly with interfaces (using `React.ReactNode` for `children`), let TypeScript infer primitive state while typing nullable/union states (`useState<User | null>(null)`), type DOM refs with element types (`useRef<HTMLInputElement>(null)`), and use React's built-in event types for handlers.",
    followUpQuestions: [
      "What is the difference between `React.ReactNode` and `React.ReactElement`?",
      "How do you type a button component that extends native `<button>` props?",
      "Why shouldn't you use `React.FC` blindly in modern React?",
    ],
    practicalExample:
      "Typed React search input component:\n```tsx\ninterface SearchProps {\n  value: string;\n  onChange: (next: string) => void;\n}\nexport function SearchBox({ value, onChange }: SearchProps) {\n  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {\n    onChange(e.target.value);\n  };\n  return <input value={value} onChange={handleInput} />;\n}\n```",
    quiz: {
      question: "Which type is standard for a React component's `children` prop?",
      options: ["React.ReactNode", "HTMLDivElement", "string only"],
      correctIndex: 0,
      explanation: "`React.ReactNode` covers JSX elements, strings, numbers, arrays, booleans, and null.",
    },
    answer:
      "Type props via interfaces (`React.ReactNode` for children), pass generics to `useState`/`useRef` when needed, and use `React.ChangeEvent` / `React.FormEvent` for event handlers.",
  },
  {
    _id: "cv-ts-generics-3",
    roadmapId: "typescript",
    category: "TypeScript",
    subtopic: "Generics",
    question: "Explain Generics and built-in Utility Types (Partial, Pick, Omit, Record, Required).",
    difficulty: "hard",
    isStructured: true,
    simpleExplanation:
      "**Generics** (`<T>`) let you write reusable, type-safe functions, API helpers, and components that preserve the caller's exact type instead of losing it with `any`. **Utility Types** transform existing types: `Partial<T>` (all optional), `Required<T>` (all required), `Pick<T, K>` (select keys), `Omit<T, K>` (remove keys), and `Record<K, V>` (key-value dictionary).",
    gujaratiExplanation:
      "**Generics (`<T>`)** reusable functions/components માં caller નો exact type જાળવી રાખે છે (`any` વગર). **Utility Types** (`Partial`, `Pick`, `Omit`, `Record`) જૂના types માંથી નવા types ઝડપથી બનાવવા મદદ કરે છે.",
    realLifeExample:
      "A Generic box `<T>` is like a clear shipping box with a label: if you put a Book inside, TypeScript knows it's `Box<Book>`; if you put a Laptop inside, it knows it's `Box<Laptop>`.",
    interviewAnswer:
      "Generics parameterize types so reusable abstractions (like `apiFetch<T>`, `useLocalStorage<T>`, or data tables) maintain strict type safety with constraints (`extends`). Built-in mapped utility types (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`) eliminate duplicate interfaces when deriving DTOs like `CreateUserInput` or `UpdateUserInput`.",
    followUpQuestions: [
      "What is the difference between `keyof T` and `typeof obj`?",
      "How would you implement your own `MyPick<T, K>` mapped type?",
      "How do generic constraints (`T extends { id: string }`) help inside functions?",
    ],
    practicalExample:
      "Generic API response + Utility types:\n```typescript\ninterface User { id: string; name: string; email: string; password: string; }\ntype PublicUser = Omit<User, \"password\">;\ntype UpdateUserDto = Partial<Pick<User, \"name\" | \"email\">>;\n\ninterface ApiResponse<T> { success: boolean; data: T; }\nconst res: ApiResponse<PublicUser[]> = { success: true, data: [] };\n```",
    quiz: {
      question: "Which Utility Type removes the `password` field from a `User` interface?",
      options: ["Pick<User, 'password'>", "Omit<User, 'password'>", "Partial<User>"],
      correctIndex: 1,
      explanation: "`Omit<T, K>` creates a new type containing all properties of `T` except those listed in `K`.",
    },
    answer:
      "Generics (`<T>`) preserve caller types across reusable code without `any`. Utility types (`Partial`, `Required`, `Pick`, `Omit`, `Record`) derive new DTOs cleanly from existing types.",
  },
];
