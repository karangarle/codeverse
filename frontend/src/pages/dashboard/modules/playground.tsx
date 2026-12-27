import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Code2, Lightbulb, Play, RotateCcw, Terminal } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  prompt: string;
  hint: string;
  starterCode: string;
}

const SOLVED_KEY = "codeverse_solved_challenges_v1";

const CHALLENGES: Challenge[] = [
  {
    id: "reverse-string",
    title: "Reverse a String",
    difficulty: "easy",
    prompt: "Write a function reverseString(str) that returns the reversed string without using built-in reverse().",
    hint: "Loop backwards from str.length - 1 to 0 or swap two pointers on a split array.",
    starterCode: `function reverseString(str) {\n  let out = "";\n  for (let i = str.length - 1; i >= 0; i--) {\n    out += str[i];\n  }\n  return out;\n}\n\nconsole.log(reverseString("CodeVerse"));\nconsole.log(reverseString("hello"));`,
  },
  {
    id: "palindrome",
    title: "Valid Palindrome (Two Pointers)",
    difficulty: "easy",
    prompt: "Check whether a string reads the same forward and backward in O(n) time and O(1) extra space.",
    hint: "Use left = 0 and right = str.length - 1 moving inward while comparing characters.",
    starterCode: `function isPalindrome(str) {\n  let l = 0, r = str.length - 1;\n  while (l < r) {\n    if (str[l] !== str[r]) return false;\n    l++; r--;\n  }\n  return true;\n}\n\nconsole.log("racecar:", isPalindrome("racecar"));\nconsole.log("mern:", isPalindrome("mern"));`,
  },
  {
    id: "two-sum",
    title: "Two Sum (Hash Map O(n))",
    difficulty: "medium",
    prompt: "Given an array of integers and a target, return indices of two numbers that add up to target.",
    hint: "Store seen numbers in a Map { value -> index } and check target - num on each pass.",
    starterCode: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));\nconsole.log(twoSum([3, 2, 4], 6));`,
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses (Stack)",
    difficulty: "medium",
    prompt: "Determine if an input string containing '()', '{}', '[]' has balanced brackets.",
    hint: "Push opening brackets onto a stack; pop and match on closing brackets.",
    starterCode: `function isValid(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}\n\nconsole.log("()[]{}:", isValid("()[]{}"));\nconsole.log("(]:", isValid("(]"));`,
  },
  {
    id: "binary-search",
    title: "Binary Search O(log n)",
    difficulty: "medium",
    prompt: "Return the index of target inside a sorted array, or -1 if missing.",
    hint: "Compute mid = l + Math.floor((r - l) / 2) and halve the search range each iteration.",
    starterCode: `function binarySearch(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l <= r) {\n    const mid = l + Math.floor((r - l) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) l = mid + 1;\n    else r = mid - 1;\n  }\n  return -1;\n}\n\nconsole.log(binarySearch([1, 3, 5, 7, 9, 12], 7));\nconsole.log(binarySearch([1, 3, 5, 7, 9, 12], 4));`,
  },
  {
    id: "flatten-array",
    title: "Deep Flatten Nested Array",
    difficulty: "medium",
    prompt: "Flatten a deeply nested array without calling Array.prototype.flat().",
    hint: "Recursively push items when Array.isArray(item) is true.",
    starterCode: `function flatten(arr, res = []) {\n  for (const item of arr) {\n    if (Array.isArray(item)) flatten(item, res);\n    else res.push(item);\n  }\n  return res;\n}\n\nconsole.log(flatten([1, [2, [3, 4], 5], 6]));`,
  },
  {
    id: "event-loop-order",
    title: "Event Loop Output Prediction",
    difficulty: "hard",
    prompt: "Run and observe how synchronous code, Promises (microtasks), and setTimeout (macrotasks) execute.",
    hint: "Sync executes first, then all microtasks drain, then macrotasks run.",
    starterCode: `console.log("1: sync start");\n\nsetTimeout(() => console.log("2: setTimeout macrotask"), 0);\n\nPromise.resolve().then(() => {\n  console.log("3: Promise microtask 1");\n  return Promise.resolve();\n}).then(() => {\n  console.log("4: Promise microtask 2");\n});\n\nconsole.log("5: sync end");`,
  },
];

const SANDBOX_HTML = `<!doctype html><html><body><script>
window.addEventListener("message", (event) => {
  const code = String(event.data || "");
  const logs = [];
  const serialize = (v) => {
    if (typeof v === "string") return v;
    try { return JSON.stringify(v); } catch { return String(v); }
  };
  const fakeConsole = {
    log: (...args) => {
      logs.push({ type: "log", text: args.map(serialize).join(" ") });
      parent.postMessage({ source: "cv-sandbox", logs }, "*");
    },
    error: (...args) => {
      logs.push({ type: "error", text: args.map(serialize).join(" ") });
      parent.postMessage({ source: "cv-sandbox", logs }, "*");
    }
  };
  try {
    const fn = new Function("console", code);
    fn(fakeConsole);
    parent.postMessage({ source: "cv-sandbox", logs, done: true }, "*");
  } catch (err) {
    logs.push({ type: "error", text: err.name + ": " + err.message });
    parent.postMessage({ source: "cv-sandbox", logs, done: true }, "*");
  }
});
<\/script></body></html>`;

export default function PlaygroundModule() {
  const [selectedId, setSelectedId] = useState(CHALLENGES[0].id);
  const challenge = CHALLENGES.find((c) => c.id === selectedId) || CHALLENGES[0];
  const [code, setCode] = useState(challenge.starterCode);
  const [logs, setLogs] = useState<{ type: string; text: string }[]>([]);
  const [showHint, setShowHint] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(SOLVED_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    setCode(challenge.starterCode);
    setLogs([]);
    setShowHint(false);
  }, [challenge]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.source === "cv-sandbox" && Array.isArray(event.data.logs)) {
        setLogs(event.data.logs);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const runCode = () => {
    setLogs([]);
    // Reload sandbox frame cleanly so timers/vars don't bleed across runs
    const frame = iframeRef.current;
    if (!frame) return;
    frame.srcdoc = SANDBOX_HTML;
    frame.onload = () => {
      frame.contentWindow?.postMessage(code, "*");
    };
  };

  const toggleSolved = () => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(challenge.id)) next.delete(challenge.id);
      else next.add(challenge.id);
      try {
        localStorage.setItem(SOLVED_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const badgeClass = (d: string) =>
    d === "easy"
      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
      : d === "medium"
      ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
      : "bg-rose-500/10 text-rose-400 border-rose-500/20";

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            JS &amp; DSA Playground
          </h1>
          <p className="text-zinc-400 mt-1.5 text-sm">
            Write and run JavaScript interview problems in an isolated browser sandbox.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300">
          Solved: <strong className="text-emerald-400">{solvedIds.size}</strong> / {CHALLENGES.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Problem List */}
        <div className="lg:col-span-4 space-y-2">
          {CHALLENGES.map((c) => {
            const active = c.id === challenge.id;
            const solved = solvedIds.has(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  active
                    ? "bg-indigo-600/15 border-indigo-500/60 text-white"
                    : "bg-[#18181b]/40 border-zinc-800/80 text-zinc-300 hover:border-zinc-700"
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate flex items-center gap-1.5">
                    {solved && <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" />}
                    <span>{c.title}</span>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-md border font-semibold uppercase ${badgeClass(c.difficulty)}`}>
                  {c.difficulty}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editor + Console */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Code2 size={18} className="text-indigo-400" />
                  {challenge.title}
                </h2>
                <p className="text-sm text-zinc-300 mt-1">{challenge.prompt}</p>
              </div>
              <button
                type="button"
                onClick={toggleSolved}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer flex-shrink-0 ${
                  solvedIds.has(challenge.id)
                    ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
                    : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-emerald-500/40"
                }`}
              >
                {solvedIds.has(challenge.id) ? "Solved ✓" : "Mark Solved"}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 font-semibold cursor-pointer"
              >
                <Lightbulb size={13} />
                {showHint ? "Hide Hint" : "Show Hint"}
              </button>
            </div>
            {showHint && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200">
                {challenge.hint}
              </div>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-[#0d0d0f]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181b] border-b border-zinc-800">
              <span className="text-xs font-mono text-zinc-400">solution.js</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCode(challenge.starterCode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-zinc-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={runCode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                >
                  <Play size={12} />
                  Run Code
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-72 p-4 bg-[#0d0d0f] font-mono text-[13px] text-zinc-200 leading-relaxed outline-none resize-y"
            />
          </div>

          {/* Output Console */}
          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-[#0d0d0f]">
            <div className="px-4 py-2 bg-[#18181b] border-b border-zinc-800 flex items-center gap-2 text-xs font-semibold text-zinc-300">
              <Terminal size={13} className="text-emerald-400" />
              Console Output
            </div>
            <div className="p-4 min-h-[110px] font-mono text-xs space-y-1.5">
              {logs.length === 0 ? (
                <span className="text-zinc-600">Click &ldquo;Run Code&rdquo; to see output...</span>
              ) : (
                logs.map((l, i) => (
                  <div
                    key={i}
                    className={l.type === "error" ? "text-rose-400" : "text-emerald-300"}
                  >
                    &gt; {l.text}
                  </div>
                ))
              )}
            </div>
          </div>

          <iframe
            ref={iframeRef}
            title="CodeVerse JS Sandbox"
            sandbox="allow-scripts"
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}
