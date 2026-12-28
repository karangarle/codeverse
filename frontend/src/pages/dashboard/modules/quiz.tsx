import { useEffect, useMemo, useState } from "react";
import {
  ALL_INTERVIEW_QUESTIONS,
  DIFFICULTY_LEVELS,
  INTERVIEW_ROADMAP,
  type DifficultyLevel,
  type StructuredInterviewQuestion,
} from "@/entities/interview";
import { api } from "@/shared/api/api";
import {
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";

const QUIZ_HISTORY_KEY = "codeverse_quiz_history_v1";

interface QuizHistoryEntry {
  id: string;
  topicId: string;
  difficulty: "all" | DifficultyLevel;
  score: number;
  total: number;
  durationSeconds: number;
  createdAt: string;
}

const loadHistory = (): QuizHistoryEntry[] => {
  try {
    const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
    return raw ? (JSON.parse(raw) as QuizHistoryEntry[]) : [];
  } catch {
    return [];
  }
};

export default function QuizModule() {
  const [topicId, setTopicId] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<"all" | DifficultyLevel>("all");
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [phase, setPhase] = useState<"setup" | "active" | "result">("setup");
  const [questions, setQuestions] = useState<StructuredInterviewQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [history, setHistory] = useState<QuizHistoryEntry[]>(loadHistory);

  const quizPool = useMemo(() => {
    return ALL_INTERVIEW_QUESTIONS.filter((q) => {
      if (!q.quiz) return false;
      if (topicId !== "all" && q.roadmapId !== topicId) return false;
      if (difficulty !== "all" && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [topicId, difficulty]);

  useEffect(() => {
    if (phase !== "active") return;
    const interval = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const startQuiz = () => {
    if (quizPool.length === 0) return;
    const shuffled = [...quizPool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, Math.min(questionCount, shuffled.length)));
    setAnswers({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setPhase("active");
  };

  const finishQuiz = () => {
    const score = questions.reduce(
      (sum, q, idx) => sum + (answers[idx] === q.quiz?.correctIndex ? 1 : 0),
      0
    );
    const entry: QuizHistoryEntry = {
      id: String(Date.now()),
      topicId,
      difficulty,
      score,
      total: questions.length,
      durationSeconds: elapsedSeconds,
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [entry, ...history].slice(0, 20);
    setHistory(nextHistory);
    try {
      localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(nextHistory));
    } catch {
      // ignore storage errors
    }
    api.post("/modules/quiz-attempts", {
      topicId,
      difficulty,
      score,
      total: questions.length,
      durationSeconds: elapsedSeconds,
    }).catch(() => {
      // keep local history if backend unavailable
    });
    setPhase("result");
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const currentQuestion = questions[currentIndex];
  const score = questions.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.quiz?.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
          Timed Quiz Arena
        </h1>
        <p className="text-zinc-400 mt-1.5 text-sm">
          Practice MCQs across all 14 interview tracks with live timer and instant answer review.
        </p>
      </div>

      {/* SETUP */}
      {phase === "setup" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 p-6 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Select Track
              </label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white outline-none focus:border-indigo-500/60"
              >
                <option value="all">All 14 Tracks (Mixed Mode)</option>
                {INTERVIEW_ROADMAP.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.order}. {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Difficulty Level
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDifficulty("all")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    difficulty === "all"
                      ? "bg-indigo-600 border-indigo-500 text-white"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  All Levels
                </button>
                {(["easy", "medium", "hard"] as DifficultyLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      difficulty === lvl
                        ? DIFFICULTY_LEVELS[lvl].pillActiveClass
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {DIFFICULTY_LEVELS[lvl].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                Questions per Session
              </label>
              <div className="flex gap-2">
                {[5, 10, 20].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQuestionCount(n)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      questionCount === n
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {n} Questions
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-zinc-800/70">
              <span className="text-xs text-zinc-400">
                <strong className="text-white">{quizPool.length}</strong> matching MCQ question
                {quizPool.length === 1 ? "" : "s"} available
              </span>
              <button
                type="button"
                disabled={quizPool.length === 0}
                onClick={startQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-sm font-semibold text-white cursor-pointer"
              >
                <Play size={15} />
                Start Quiz
              </button>
            </div>
          </div>

          {/* Recent Attempts */}
          <div className="rounded-2xl bg-[#18181b]/45 border border-zinc-800/80 p-5 space-y-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy size={15} className="text-amber-400" />
              Recent Attempts
            </h2>
            {history.length === 0 ? (
              <p className="text-xs text-zinc-500 py-8 text-center">
                No quiz attempts yet. Start your first session!
              </p>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                {history.slice(0, 8).map((h) => {
                  const pct = Math.round((h.score / h.total) * 100);
                  const track =
                    h.topicId === "all"
                      ? "Mixed"
                      : INTERVIEW_ROADMAP.find((t) => t.id === h.topicId)?.shortTitle || h.topicId;
                  return (
                    <div
                      key={h.id}
                      className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-zinc-200 truncate">{track}</div>
                        <div className="text-[11px] text-zinc-500">
                          {formatTime(h.durationSeconds)} • {h.difficulty}
                        </div>
                      </div>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md ${
                          pct >= 70
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-amber-500/15 text-amber-400"
                        }`}
                      >
                        {h.score}/{h.total} ({pct}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE QUIZ */}
      {phase === "active" && currentQuestion?.quiz && (
        <div className="max-w-3xl rounded-2xl bg-[#18181b]/55 border border-zinc-800 p-6 space-y-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-indigo-300">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono">
              <Clock size={13} className="text-amber-400" />
              {formatTime(elapsedSeconds)}
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
              {currentQuestion.category}
            </span>
            <span className={`px-2 py-0.5 rounded border ${DIFFICULTY_LEVELS[currentQuestion.difficulty].badgeClass}`}>
              {DIFFICULTY_LEVELS[currentQuestion.difficulty].label}
            </span>
          </div>

          <h2 className="text-lg font-bold text-white leading-snug">
            {currentQuestion.quiz.question}
          </h2>

          <div className="space-y-2.5">
            {currentQuestion.quiz.options.map((opt, idx) => {
              const selected = answers[currentIndex] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentIndex]: idx }))}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center gap-3 cursor-pointer ${
                    selected
                      ? "bg-indigo-600/20 border-indigo-500 text-white"
                      : "bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  <span className="w-6 h-6 rounded-md bg-zinc-950/70 border border-current/20 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={finishQuiz}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
              >
                Submit Quiz
              </button>
            )}
          </div>
        </div>
      )}

      {/* RESULTS */}
      {phase === "result" && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#18181b]/55 border border-zinc-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
                <Target size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white">
                  Score: {score} / {questions.length} (
                  {Math.round((score / Math.max(1, questions.length)) * 100)}%)
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Completed in {formatTime(elapsedSeconds)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white cursor-pointer"
            >
              <RotateCcw size={15} />
              New Quiz
            </button>
          </div>

          <div className="space-y-3">
            {questions.map((q, idx) => {
              const userAns = answers[idx];
              const correctAns = q.quiz!.correctIndex;
              const right = userAns === correctAns;
              return (
                <div
                  key={q._id}
                  className={`p-4 rounded-2xl border ${
                    right
                      ? "bg-emerald-500/5 border-emerald-500/25"
                      : "bg-rose-500/5 border-rose-500/25"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {right ? (
                      <CheckCircle2 size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-rose-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="space-y-1 text-sm">
                      <p className="font-bold text-white">
                        {idx + 1}. {q.quiz!.question}
                      </p>
                      <p className="text-xs text-zinc-300">
                        Your answer:{" "}
                        <strong className={right ? "text-emerald-300" : "text-rose-300"}>
                          {userAns !== undefined ? q.quiz!.options[userAns] : "Skipped"}
                        </strong>
                        {!right && (
                          <>
                            {" "}
                            • Correct:{" "}
                            <strong className="text-emerald-300">
                              {q.quiz!.options[correctAns]}
                            </strong>
                          </>
                        )}
                      </p>
                      {q.quiz!.explanation && (
                        <p className="text-xs text-zinc-400 pt-1">{q.quiz!.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
