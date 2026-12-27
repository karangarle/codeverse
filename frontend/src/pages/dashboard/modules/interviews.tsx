import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/shared/api/api";
import { useDebounce } from "@/shared/hooks/useDebounce";
import {
  ALL_INTERVIEW_QUESTIONS,
  DIFFICULTY_LEVELS,
  INTERVIEW_ROADMAP,
  type DifficultyLevel,
  type QuizQuestion,
  type StructuredInterviewQuestion,
} from "@/entities/interview";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  HelpCircle,
  Languages,
  Layers,
  Lightbulb,
  ListChecks,
  MessageSquareQuote,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Target,
  XCircle,
} from "lucide-react";

const PREPARED_STORAGE_KEY = "codeverse_prepared_interviews_v1";
const BOOKMARKED_STORAGE_KEY = "codeverse_bookmarked_interviews_v1";
const NOTES_STORAGE_KEY = "codeverse_notes_interviews_v1";
const GUJARATI_STORAGE_KEY = "codeverse_show_gujarati_v1";

// ─────────────────────────────────────────────────────────────────────────────
//  Code Block & Rich Text Renderer
// ─────────────────────────────────────────────────────────────────────────────
const CodeBlock = ({ code, lang }: { code: string; lang: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-zinc-800 bg-[#0d0d0f] shadow-md">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#18181b] border-b border-zinc-800/80">
        <span className="text-[11px] text-zinc-400 font-mono lowercase">{lang || "text"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          <span className={copied ? "text-emerald-400 font-medium" : ""}>
            {copied ? "Copied!" : "Copy"}
          </span>
        </button>
      </div>
      <div className="p-3.5 overflow-x-auto custom-scrollbar">
        <pre className="text-[12.5px] font-mono text-zinc-200 leading-relaxed">
          <code>{code.trim()}</code>
        </pre>
      </div>
    </div>
  );
};

const InlineFormattedText = ({ text }: { text: string }) => {
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.startsWith("**") && seg.endsWith("**")) {
          return (
            <strong key={i} className="text-white font-semibold">
              {seg.slice(2, -2)}
            </strong>
          );
        }
        if (seg.startsWith("`") && seg.endsWith("`")) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-zinc-800/90 border border-zinc-700/60 text-indigo-300 font-mono text-[0.86em]"
            >
              {seg.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{seg}</span>;
      })}
    </>
  );
};

const RichText = ({ content }: { content: string }) => {
  const parts = content.split(/```([\w-]*)\n([\s\S]*?)```/g);
  return (
    <div className="space-y-2 text-zinc-300 text-sm leading-relaxed">
      {parts.map((part, index) => {
        if (index % 3 === 0) {
          const trimmed = part.trim();
          if (!trimmed) return null;
          return (
            <div key={index} className="whitespace-pre-wrap">
              <InlineFormattedText text={trimmed} />
            </div>
          );
        }
        if (index % 3 === 1) return null;
        return <CodeBlock key={index} code={part} lang={parts[index - 1] || "text"} />;
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  Interactive Quiz Widget (Section 7)
// ─────────────────────────────────────────────────────────────────────────────
const QuizCard = ({ quiz }: { quiz: QuizQuestion }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === quiz.correctIndex;

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-white">{quiz.question}</p>
      <div className="grid gap-2">
        {quiz.options.map((option, idx) => {
          const picked = selected === idx;
          const correct = idx === quiz.correctIndex;

          let styleClass =
            "bg-zinc-900/70 border-zinc-800 text-zinc-200 hover:border-indigo-500/50 hover:bg-zinc-900";
          if (isAnswered) {
            if (correct) {
              styleClass = "bg-emerald-500/15 border-emerald-500/60 text-emerald-200";
            } else if (picked && !correct) {
              styleClass = "bg-rose-500/15 border-rose-500/60 text-rose-200";
            } else {
              styleClass = "bg-zinc-900/40 border-zinc-800/60 text-zinc-500";
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs md:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${styleClass}`}
            >
              <span className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-zinc-950/60 border border-current/20 flex items-center justify-center text-[11px] font-bold flex-shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option}</span>
              </span>
              {isAnswered && correct && <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />}
              {isAnswered && picked && !correct && <XCircle size={16} className="text-rose-400 flex-shrink-0" />}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border text-xs ${
            isCorrect
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
              : "bg-rose-500/10 border-rose-500/30 text-rose-200"
          }`}
        >
          <div>
            <span className="font-bold mr-1.5">
              {isCorrect ? "Correct!" : "Not quite."}
            </span>
            {quiz.explanation && <span className="text-zinc-200/90">{quiz.explanation}</span>}
          </div>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer flex-shrink-0"
          >
            <RotateCcw size={12} />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  7-Part Structured Answer View
// ─────────────────────────────────────────────────────────────────────────────
const StructuredAnswer = ({
  q,
  showGujarati,
}: {
  q: StructuredInterviewQuestion;
  showGujarati: boolean;
}) => {
  const [copiedAnswer, setCopiedAnswer] = useState(false);

  const handleCopyAnswer = () => {
    if (!q.interviewAnswer) return;
    navigator.clipboard.writeText(q.interviewAnswer);
    setCopiedAnswer(true);
    setTimeout(() => setCopiedAnswer(false), 1800);
  };

  return (
    <div className="space-y-4">
      {/* 1. Simple Explanation */}
      {q.simpleExplanation && (
        <section className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
            <BookOpen size={14} />
            <span>1. Simple Explanation</span>
          </div>
          <RichText content={q.simpleExplanation} />
        </section>
      )}

      {/* 2. Gujarati Explanation */}
      {showGujarati && q.gujaratiExplanation && (
        <section className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">
            <Languages size={14} />
            <span>2. Gujarati Explanation (ગુજરાતી સમજૂતી)</span>
          </div>
          <RichText content={q.gujaratiExplanation} />
        </section>
      )}

      {/* 3. Real-Life Example */}
      {q.realLifeExample && (
        <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
            <Lightbulb size={14} />
            <span>3. Real-Life Example</span>
          </div>
          <RichText content={q.realLifeExample} />
        </section>
      )}

      {/* 4. Interview Answer */}
      {q.interviewAnswer && (
        <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <MessageSquareQuote size={14} />
              <span>4. Interview Answer</span>
            </div>
            <button
              type="button"
              onClick={handleCopyAnswer}
              className="flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-zinc-900/70 border border-zinc-800 text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors cursor-pointer"
            >
              {copiedAnswer ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span className={copiedAnswer ? "text-emerald-400" : ""}>
                {copiedAnswer ? "Copied!" : "Copy"}
              </span>
            </button>
          </div>
          <blockquote className="border-l-2 border-emerald-500/60 pl-3.5 text-sm text-zinc-100 leading-relaxed italic">
            &ldquo;{q.interviewAnswer}&rdquo;
          </blockquote>
        </section>
      )}

      {/* 5. Important Follow-up Questions */}
      {q.followUpQuestions && q.followUpQuestions.length > 0 && (
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2.5">
            <HelpCircle size={14} className="text-indigo-400" />
            <span>5. Important Follow-up Questions</span>
          </div>
          <ul className="space-y-1.5">
            {q.followUpQuestions.map((fq, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                <span className="text-indigo-400 font-semibold text-xs mt-0.5">{idx + 1}.</span>
                <span>{fq}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 6. Practical Example */}
      {q.practicalExample && (
        <section className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300 mb-2">
            <Code2 size={14} />
            <span>6. Practical Example</span>
          </div>
          <RichText content={q.practicalExample} />
        </section>
      )}

      {/* 7. Test Your Knowledge */}
      {q.quiz && (
        <section className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300 mb-2.5">
            <Target size={14} />
            <span>7. Test Your Knowledge</span>
          </div>
          <QuizCard quiz={q.quiz} />
        </section>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  Main Module
// ─────────────────────────────────────────────────────────────────────────────
interface InterviewsModuleProps {
  initialSearch?: string;
  initialTopicId?: string;
}

export default function InterviewsModule({ initialSearch, initialTopicId }: InterviewsModuleProps) {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"roadmap" | "all">(initialTopicId ? "all" : "roadmap");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initialTopicId || null);
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | DifficultyLevel>("all");
  const [structuredOnly, setStructuredOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 150);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showSyllabus, setShowSyllabus] = useState(true);

  const [showGujarati, setShowGujarati] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(GUJARATI_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  const [preparedIds, setPreparedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(PREPARED_STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKED_STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  const [notesById, setNotesById] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  // Sync route param changes (deep links like /dashboard/interviews/react)
  useEffect(() => {
    if (initialTopicId) {
      setSelectedTopicId(initialTopicId);
      setViewMode("all");
    } else if (!initialSearch) {
      setSelectedTopicId(null);
    }
  }, [initialTopicId, initialSearch]);

  // Pull server-synced progress/bookmarks/notes when logged in
  useEffect(() => {
    let cancelled = false;
    api
      .get("/modules/interview-progress")
      .then((res) => {
        if (cancelled) return;
        const rows = Array.isArray(res.data?.data) ? res.data.data : [];
        if (rows.length === 0) return;
        setPreparedIds((prev) => {
          const next = new Set(prev);
          for (const r of rows) {
            if (r.isPrepared) next.add(r.questionId);
          }
          return next;
        });
        setBookmarkedIds((prev) => {
          const next = new Set(prev);
          for (const r of rows) {
            if (r.isBookmarked) next.add(r.questionId);
          }
          return next;
        });
        setNotesById((prev) => {
          const next = { ...prev };
          for (const r of rows) {
            if (typeof r.note === "string" && r.note) next[r.questionId] = r.note;
          }
          return next;
        });
      })
      .catch(() => {
        // Offline / unseeded DB — fall back seamlessly to localStorage
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (initialSearch) {
      setSearchTerm(initialSearch);
      setViewMode("all");
    }
  }, [initialSearch]);

  const toggleGujarati = () => {
    setShowGujarati((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(GUJARATI_STORAGE_KEY, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const togglePrepared = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPreparedIds((prev) => {
      const next = new Set(prev);
      const isPrepared = !next.has(id);
      if (isPrepared) next.add(id);
      else next.delete(id);
      try {
        localStorage.setItem(PREPARED_STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      api.put(`/modules/interview-progress/${encodeURIComponent(id)}`, { isPrepared }).catch(() => {});
      return next;
    });
  };

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      const isBookmarked = !next.has(id);
      if (isBookmarked) next.add(id);
      else next.delete(id);
      try {
        localStorage.setItem(BOOKMARKED_STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // ignore storage errors
      }
      api.put(`/modules/interview-progress/${encodeURIComponent(id)}`, { isBookmarked }).catch(() => {});
      return next;
    });
  };

  const updateNote = (id: string, note: string) => {
    setNotesById((prev) => {
      const next = { ...prev, [id]: note };
      try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const saveNoteToServer = (id: string, note: string) => {
    api.put(`/modules/interview-progress/${encodeURIComponent(id)}`, { note }).catch(() => {});
  };

  const selectedTopic = useMemo(
    () => INTERVIEW_ROADMAP.find((t) => t.id === selectedTopicId) || null,
    [selectedTopicId]
  );

  // Per-topic stats for the 14 Roadmap cards
  const topicStats = useMemo(() => {
    const map = new Map<
      string,
      { total: number; easy: number; medium: number; hard: number; structured: number; prepared: number }
    >();
    for (const topic of INTERVIEW_ROADMAP) {
      map.set(topic.id, { total: 0, easy: 0, medium: 0, hard: 0, structured: 0, prepared: 0 });
    }
    for (const q of ALL_INTERVIEW_QUESTIONS) {
      const st = map.get(q.roadmapId);
      if (!st) continue;
      st.total += 1;
      st[q.difficulty] += 1;
      if (q.isStructured) st.structured += 1;
      if (preparedIds.has(q._id)) st.prepared += 1;
    }
    return map;
  }, [preparedIds]);

  const totalStructured = useMemo(
    () => ALL_INTERVIEW_QUESTIONS.filter((q) => q.isStructured).length,
    []
  );

  const filteredQuestions = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return ALL_INTERVIEW_QUESTIONS.filter((q) => {
      if (selectedTopicId && q.roadmapId !== selectedTopicId) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      if (structuredOnly && !q.isStructured) return false;
      if (bookmarkedOnly && !bookmarkedIds.has(q._id)) return false;
      if (!query) return true;

      const haystack = [
        q.question,
        q.answer,
        q.category,
        q.subtopic || "",
        q.simpleExplanation || "",
        q.gujaratiExplanation || "",
        q.realLifeExample || "",
        q.interviewAnswer || "",
        notesById[q._id] || "",
        ...(q.followUpQuestions || []),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedTopicId, difficultyFilter, structuredOnly, bookmarkedOnly, bookmarkedIds, notesById, debouncedSearch]);

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setViewMode("all");
    setExpandedId(null);
    setSearchTerm("");
    setShowSyllabus(true);
    navigate(`/dashboard/interviews/${topicId}`);
  };

  const handleBackToRoadmap = () => {
    setSelectedTopicId(null);
    setViewMode("roadmap");
    setExpandedId(null);
    setSearchTerm("");
    navigate("/dashboard/interviews");
  };

  const overallProgress =
    ALL_INTERVIEW_QUESTIONS.length > 0
      ? Math.round((preparedIds.size / ALL_INTERVIEW_QUESTIONS.length) * 100)
      : 0;

  return (
    <div className="space-y-7 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles size={13} />
            <span>CodeVerse – Complete Interview Preparation Roadmap</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Interview Questions
          </h1>
          <p className="text-zinc-400 mt-1.5 text-sm">
            14 Beginner-to-Advanced tracks • 3 Difficulty Levels • 7-Part Structured Q&amp;A with Gujarati explanations &amp; quizzes.
          </p>
        </div>

        {/* Progress Card */}
        <div className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-[#18181b]/60 border border-zinc-800/80 min-w-[260px]">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-zinc-400 font-medium">Prep Progress</span>
              <span className="text-white font-bold">
                {preparedIds.size} / {ALL_INTERVIEW_QUESTIONS.length} ({overallProgress}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              {totalStructured} interactive 7-part guides + {ALL_INTERVIEW_QUESTIONS.length - totalStructured} quick Q&amp;As
            </p>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* View Switcher */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleBackToRoadmap}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              viewMode === "roadmap" && !selectedTopicId
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
            }`}
          >
            <Layers size={14} />
            Roadmap (14 Topics)
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedTopicId(null);
              setViewMode("all");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              viewMode === "all" && !selectedTopicId
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
            }`}
          >
            <ListChecks size={14} />
            All Questions ({ALL_INTERVIEW_QUESTIONS.length})
          </button>

          <button
            type="button"
            onClick={toggleGujarati}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              showGujarati
                ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-300"
                : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white"
            }`}
            title="Show or hide Gujarati explanations"
          >
            <Languages size={14} />
            <span>ગુજરાતી {showGujarati ? "ON" : "OFF"}</span>
          </button>
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search topic, question, Gujarati..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (e.target.value.trim() && viewMode === "roadmap") {
                setViewMode("all");
              }
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-[#18181b]/50 border border-zinc-800 focus:border-indigo-500/60 rounded-xl text-xs md:text-sm text-white focus:outline-none transition-all placeholder-zinc-500"
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────
          ROADMAP GRID VIEW (14 Ordered Topics)
         ───────────────────────────────────────────────────────────────────── */}
      {viewMode === "roadmap" && !selectedTopicId && (
        <div className="space-y-6">
          {/* 3 Difficulty Levels Legend */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(["easy", "medium", "hard"] as DifficultyLevel[]).map((lvl) => {
              const meta = DIFFICULTY_LEVELS[lvl];
              const count = ALL_INTERVIEW_QUESTIONS.filter((q) => q.difficulty === lvl).length;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setDifficultyFilter(lvl);
                    setViewMode("all");
                  }}
                  className="text-left p-4 rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 hover:border-zinc-700 transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <span className={`inline-block text-[11px] px-2 py-0.5 rounded-md border font-bold uppercase tracking-wider ${meta.badgeClass}`}>
                      {meta.label}
                    </span>
                    <p className="text-xs text-zinc-400 mt-1.5 flex items-center gap-1.5">
                      <Briefcase size={12} />
                      <span>{meta.experience}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-white">{count}</span>
                    <span className="block text-[11px] text-zinc-500">questions</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 14 Topic Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {INTERVIEW_ROADMAP.map((topic) => {
              const st = topicStats.get(topic.id) || {
                total: 0,
                easy: 0,
                medium: 0,
                hard: 0,
                structured: 0,
                prepared: 0,
              };
              const pct = st.total > 0 ? Math.round((st.prepared / st.total) * 100) : 0;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className="group text-left p-5 rounded-2xl bg-[#18181b]/40 border border-zinc-800/80 hover:border-indigo-500/45 hover:bg-[#18181b]/65 transition-all flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br border font-extrabold text-xs ${topic.accent}`}
                      >
                        {String(topic.order).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-medium">
                        {topic.subtopics.length} subtopics
                      </span>
                    </div>

                    <h3 className="font-bold text-white text-base group-hover:text-indigo-200 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {topic.subtitle}
                    </p>

                    {/* Preview Subtopics */}
                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {topic.subtopics.slice(0, 3).map((sub) => (
                        <span
                          key={sub}
                          className="text-[10.5px] px-2 py-0.5 rounded-md bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 truncate max-w-[180px]"
                        >
                          {sub}
                        </span>
                      ))}
                      {topic.subtopics.length > 3 && (
                        <span className="text-[10.5px] px-2 py-0.5 rounded-md bg-zinc-900/60 text-zinc-500">
                          +{topic.subtopics.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Level badges + Progress */}
                  <div className="space-y-2.5 pt-3 border-t border-zinc-800/70">
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold">
                          L1: {st.easy}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-semibold">
                          L2: {st.medium}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 font-semibold">
                          L3: {st.hard}
                        </span>
                      </div>
                      <span className="text-indigo-300 font-semibold flex items-center gap-1">
                        <Sparkles size={11} />
                        {st.structured} guides
                      </span>
                    </div>

                    <div>
                      <div className="flex justify-between text-[10.5px] text-zinc-500 mb-1">
                        <span>{st.prepared}/{st.total} prepared</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────────
          QUESTIONS LIST VIEW (Selected Topic or All Questions)
         ───────────────────────────────────────────────────────────────────── */}
      {(viewMode === "all" || selectedTopicId) && (
        <div className="space-y-5">
          {/* Selected Topic Header & Syllabus Checklist */}
          {selectedTopic && (
            <div className="rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <button
                    type="button"
                    onClick={handleBackToRoadmap}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 mb-2 cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    Back to 14-Topic Roadmap
                  </button>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br border font-extrabold text-xs ${selectedTopic.accent}`}
                    >
                      {String(selectedTopic.order).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-white">{selectedTopic.title}</h2>
                      <p className="text-xs text-zinc-400">{selectedTopic.subtitle}</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSyllabus((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer self-start sm:self-center"
                >
                  <ListChecks size={14} />
                  <span>{showSyllabus ? "Hide" : "Show"} Syllabus ({selectedTopic.subtopics.length})</span>
                </button>
              </div>

              {showSyllabus && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-3 border-t border-zinc-800/70">
                  {selectedTopic.subtopics.map((sub, i) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSearchTerm(searchTerm === sub ? "" : sub)}
                      className={`text-left px-3 py-2 rounded-xl border text-xs transition-all flex items-center gap-2 cursor-pointer ${
                        searchTerm === sub
                          ? "bg-indigo-600/20 border-indigo-500/60 text-indigo-200"
                          : "bg-zinc-900/50 border-zinc-800/70 text-zinc-300 hover:border-zinc-700"
                      }`}
                    >
                      <span className="text-[10px] font-bold text-zinc-500 w-5 flex-shrink-0">
                        {i + 1}.
                      </span>
                      <span className="truncate">{sub}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Filters Strip: Topic Pills (when browsing All) + Difficulty Levels + 7-Part Filter */}
          <div className="flex flex-col gap-3 pb-3 border-b border-zinc-800/60">
            {/* 3 Difficulty Levels */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDifficultyFilter("all")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  difficultyFilter === "all"
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                All Levels
              </button>
              {(["easy", "medium", "hard"] as DifficultyLevel[]).map((lvl) => {
                const meta = DIFFICULTY_LEVELS[lvl];
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficultyFilter(lvl)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      difficultyFilter === lvl
                        ? meta.pillActiveClass
                        : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {meta.label} · {meta.experience}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setBookmarkedOnly((prev) => !prev)}
                className={`ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  bookmarkedOnly
                    ? "bg-amber-500/20 border-amber-500/60 text-amber-200"
                    : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                <Bookmark size={13} />
                Bookmarked ({bookmarkedIds.size})
              </button>

              <button
                type="button"
                onClick={() => setStructuredOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  structuredOnly
                    ? "bg-violet-600/25 border-violet-500/60 text-violet-200"
                    : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                <Sparkles size={13} />
                7-Part Guides Only
              </button>
            </div>

            {/* Quick topic chips when viewing All Questions */}
            {!selectedTopicId && (
              <div className="flex flex-wrap gap-1.5">
                {INTERVIEW_ROADMAP.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic.id)}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900/60 border border-zinc-800 text-[11px] font-medium text-zinc-400 hover:text-white hover:border-indigo-500/40 transition-colors cursor-pointer"
                  >
                    {topic.order}. {topic.shortTitle}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Count + Reset */}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>
              Showing <strong className="text-white">{filteredQuestions.length}</strong> question
              {filteredQuestions.length === 1 ? "" : "s"}
              {searchTerm && (
                <>
                  {" "}
                  matching <span className="text-indigo-300">&ldquo;{searchTerm}&rdquo;</span>
                </>
              )}
            </span>
            {(searchTerm || difficultyFilter !== "all" || structuredOnly || bookmarkedOnly) && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setDifficultyFilter("all");
                  setStructuredOnly(false);
                  setBookmarkedOnly(false);
                }}
                className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Accordion List */}
          <div className="space-y-3.5">
            {filteredQuestions.map((q) => {
              const isExpanded = expandedId === q._id;
              const isPrepared = preparedIds.has(q._id);
              const meta = DIFFICULTY_LEVELS[q.difficulty];

              return (
                <div
                  key={q._id}
                  className={`rounded-2xl border overflow-hidden transition-all ${
                    isExpanded
                      ? "bg-[#18181b]/55 border-indigo-500/40 shadow-xl shadow-black/20"
                      : "bg-[#18181b]/35 border-zinc-800/80 hover:border-zinc-700/70"
                  }`}
                >
                  {/* Question Header */}
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : q._id)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => togglePrepared(q._id, e)}
                        title={isPrepared ? "Marked as prepared" : "Mark as prepared"}
                        className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                          isPrepared
                            ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-400"
                            : "bg-zinc-900 border-zinc-700 text-zinc-600 hover:border-emerald-500/40 hover:text-emerald-400"
                        }`}
                      >
                        <Check size={14} />
                      </button>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-white text-sm md:text-base leading-snug">
                          {q.question}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-2.5">
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium">
                            {q.category}
                          </span>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-md border font-semibold ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                          {q.isStructured && (
                            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-violet-500/10 border border-violet-500/25 text-violet-300 font-semibold">
                              <Sparkles size={11} />
                              7-Part Guide
                            </span>
                          )}
                          {q.subtopic && (
                            <span className="text-[11px] text-zinc-500 truncate max-w-[220px]">
                              • {q.subtopic}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={(e) => toggleBookmark(q._id, e)}
                        title={bookmarkedIds.has(q._id) ? "Remove bookmark" : "Bookmark question"}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                          bookmarkedIds.has(q._id)
                            ? "bg-amber-500/15 border-amber-500/50 text-amber-400"
                            : "bg-zinc-900/80 border-zinc-800/70 text-zinc-500 hover:text-amber-300"
                        }`}
                      >
                        <Bookmark size={15} fill={bookmarkedIds.has(q._id) ? "currentColor" : "none"} />
                      </button>
                      <div className="text-zinc-400 bg-zinc-900/80 p-2 rounded-xl border border-zinc-800/70 hover:text-white transition-colors">
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Answer Body */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-4 border-t border-zinc-800/70 bg-zinc-950/30 space-y-4">
                      {q.isStructured ? (
                        <StructuredAnswer q={q} showGujarati={showGujarati} />
                      ) : (
                        <div className="flex items-start gap-3">
                          <Sparkles size={16} className="text-amber-400/80 mt-1 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <RichText content={q.answer} />
                          </div>
                        </div>
                      )}

                      {/* Personal Notes */}
                      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5 space-y-2">
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                          <StickyNote size={13} className="text-amber-400" />
                          <span>Personal Notes (auto-saved)</span>
                        </div>
                        <textarea
                          rows={2}
                          value={notesById[q._id] || ""}
                          onChange={(e) => updateNote(q._id, e.target.value)}
                          onBlur={(e) => saveNoteToServer(q._id, e.target.value)}
                          placeholder="Write your own shortcut, project example, or reminder for this question..."
                          className="w-full px-3 py-2 rounded-lg bg-zinc-950/70 border border-zinc-800 focus:border-indigo-500/50 text-xs text-zinc-200 placeholder-zinc-600 outline-none resize-y"
                        />
                      </div>

                      <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-500">
                          {isPrepared
                            ? "You marked this question as prepared."
                            : "Review and mark prepared to track your progress."}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => togglePrepared(q._id, e)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            isPrepared
                              ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
                              : "bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-300"
                          }`}
                        >
                          <CheckCircle2 size={14} />
                          {isPrepared ? "Prepared" : "Mark as Prepared"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredQuestions.length === 0 && (
              <div className="py-16 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center">
                <HelpCircle size={40} className="text-zinc-700 mb-3" />
                <h3 className="font-semibold text-zinc-300">No Questions Found</h3>
                <p className="text-sm text-zinc-500 mt-1">
                  Try clearing a filter or searching with different keywords.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
