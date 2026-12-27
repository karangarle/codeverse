import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/shared/store/auth.store";
import { ALL_INTERVIEW_QUESTIONS, INTERVIEW_ROADMAP } from "@/entities/interview";
import { staticCourses, staticTopics } from "@/shared/data/staticData";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  HelpCircle,
  Sparkles,
  Target,
} from "lucide-react";

const readStringArray = (key: string): string[] => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

interface QuizHistoryEntry {
  score: number;
  total: number;
  createdAt: string;
}

const readQuizHistory = (): QuizHistoryEntry[] => {
  try {
    const raw = localStorage.getItem("codeverse_quiz_history_v1");
    return raw ? (JSON.parse(raw) as QuizHistoryEntry[]) : [];
  } catch {
    return [];
  }
};

export default function OverviewModule() {
  const { user } = useAuthStore();

  const preparedIds = useMemo(() => new Set(readStringArray("codeverse_prepared_interviews_v1")), []);
  const bookmarkedIds = useMemo(() => new Set(readStringArray("codeverse_bookmarked_interviews_v1")), []);
  const solvedIds = useMemo(() => new Set(readStringArray("codeverse_solved_challenges_v1")), []);
  const quizHistory = useMemo(() => readQuizHistory(), []);

  const overallPct = ALL_INTERVIEW_QUESTIONS.length
    ? Math.round((preparedIds.size / ALL_INTERVIEW_QUESTIONS.length) * 100)
    : 0;

  const avgQuizPct = useMemo(() => {
    if (quizHistory.length === 0) return 0;
    const totals = quizHistory.reduce(
      (acc, h) => ({ s: acc.s + h.score, t: acc.t + h.total }),
      { s: 0, t: 0 }
    );
    return totals.t > 0 ? Math.round((totals.s / totals.t) * 100) : 0;
  }, [quizHistory]);

  const trackProgress = useMemo(() => {
    return INTERVIEW_ROADMAP.map((topic) => {
      const qs = ALL_INTERVIEW_QUESTIONS.filter((q) => q.roadmapId === topic.id);
      const done = qs.filter((q) => preparedIds.has(q._id)).length;
      const pct = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;
      return { topic, total: qs.length, done, pct };
    });
  }, [preparedIds]);

  const nextRecommended =
    trackProgress.find((t) => t.pct < 100) || trackProgress[0];

  const stats = [
    {
      label: "Questions Prepared",
      value: `${preparedIds.size} / ${ALL_INTERVIEW_QUESTIONS.length}`,
      sub: `${overallPct}% overall readiness`,
      icon: CheckCircle2,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Bookmarked Q&As",
      value: String(bookmarkedIds.size),
      sub: "Saved for quick revision",
      icon: Bookmark,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Quiz Accuracy",
      value: quizHistory.length ? `${avgQuizPct}%` : "—",
      sub: `${quizHistory.length} quiz session${quizHistory.length === 1 ? "" : "s"}`,
      icon: Target,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: "Coding Solved",
      value: `${solvedIds.size} / 7`,
      sub: "Interactive JS & DSA lab",
      icon: Code2,
      color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Greeting Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-600/20 via-[#18181b]/70 to-violet-600/10 border border-indigo-500/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Flame size={13} />
            <span>Welcome back to CodeVerse</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Hi, {user?.name || "Developer"} 👋
          </h1>
          <p className="text-sm text-zinc-300 max-w-xl">
            Stay consistent across your {INTERVIEW_ROADMAP.length} interview tracks,{" "}
            {staticCourses.length} core courses ({staticTopics.length} topics), and hands-on coding
            challenges.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={`/dashboard/interviews/${nextRecommended.topic.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-colors"
          >
            Continue: {nextRecommended.topic.shortTitle}
            <ArrowRight size={15} />
          </Link>
          <Link
            to="/dashboard/quiz"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900/80 border border-zinc-700 hover:border-indigo-500/50 text-zinc-200 text-sm font-semibold transition-colors"
          >
            <Target size={15} />
            Take a Quiz
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="p-5 rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 space-y-3"
            >
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${s.color}`}>
                <Icon size={18} />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs font-semibold text-zinc-300 mt-0.5">{s.label}</div>
                <div className="text-[11px] text-zinc-500 mt-0.5">{s.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/dashboard/interviews"
          className="p-5 rounded-2xl bg-[#18181b]/40 border border-zinc-800 hover:border-indigo-500/50 transition-all group"
        >
          <HelpCircle size={20} className="text-indigo-400 mb-3" />
          <h3 className="font-bold text-white group-hover:text-indigo-200">Interview Roadmap</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Browse 14 tracks with 7-part Q&amp;A guides, Gujarati explanations, notes &amp; bookmarks.
          </p>
        </Link>

        <Link
          to="/dashboard/playground"
          className="p-5 rounded-2xl bg-[#18181b]/40 border border-zinc-800 hover:border-violet-500/50 transition-all group"
        >
          <Code2 size={20} className="text-violet-400 mb-3" />
          <h3 className="font-bold text-white group-hover:text-violet-200">JS &amp; DSA Playground</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Write, run, and test real interview coding problems in a live sandboxed editor.
          </p>
        </Link>

        <Link
          to="/dashboard/courses"
          className="p-5 rounded-2xl bg-[#18181b]/40 border border-zinc-800 hover:border-emerald-500/50 transition-all group"
        >
          <BookOpen size={20} className="text-emerald-400 mb-3" />
          <h3 className="font-bold text-white group-hover:text-emerald-200">Courses &amp; Visualizers</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Learn visually with 7 interactive components for React, Node, Express, and DSA.
          </p>
        </Link>
      </div>

      {/* 14-Track Readiness Grid */}
      <div className="rounded-2xl bg-[#18181b]/40 border border-zinc-800/80 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-400" />
              Track Readiness
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Click any track to jump straight into its questions.
            </p>
          </div>
          <Link
            to="/dashboard/interviews"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {trackProgress.map(({ topic, total, done, pct }) => (
            <Link
              key={topic.id}
              to={`/dashboard/interviews/${topic.id}`}
              className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-indigo-500/40 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-200 truncate">
                  {topic.order}. {topic.shortTitle}
                </span>
                <span className="text-[11px] font-semibold text-zinc-400 flex-shrink-0">
                  {done}/{total}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
