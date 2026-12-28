import { Link } from "react-router-dom";
import { useAuthStore } from "@/shared/store/auth.store";
import { ALL_INTERVIEW_QUESTIONS, INTERVIEW_ROADMAP } from "@/entities/interview";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

export default function LandingPage() {
  const { token } = useAuthStore();
  const structuredCount = ALL_INTERVIEW_QUESTIONS.filter((q) => q.isStructured).length;

  const features = [
    {
      icon: Layers,
      title: "14-Track Roadmap",
      desc: "Structured Beginner-to-Advanced coverage from Web Fundamentals and HTML/CSS to MERN, SQL, Git, DSA, and HR.",
      color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    },
    {
      icon: Sparkles,
      title: "7-Part Q&A + Gujarati",
      desc: "Simple explanation, Gujarati summary, real-life analogy, copyable interview answer, follow-ups, code example & MCQ quiz.",
      color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    },
    {
      icon: Target,
      title: "Timed Quiz Arena",
      desc: "Test yourself by topic and difficulty level (Fresher, Intermediate, Experienced) with instant review & score history.",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      icon: Code2,
      title: "Sandboxed JS Playground",
      desc: "Practice core JavaScript & DSA interview problems live in the browser with captured console output and hints.",
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      icon: BookOpen,
      title: "Courses & Visualizers",
      desc: "Interactive visualizers for JSX, Props, useState, Node.js, Express, Arrays, and Linked Lists alongside curated lessons.",
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      icon: ShieldCheck,
      title: "Production MERN Architecture",
      desc: "JWT + HttpOnly refresh cookies, RBAC, env-driven CORS, Docker Compose, GitHub Actions CI, and MongoDB progress sync.",
      color: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-indigo-500/30">
      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[140px]" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 font-extrabold text-sm">
            CV
          </span>
          <span className="font-extrabold text-lg tracking-tight">CodeVerse</span>
        </Link>

        <div className="flex items-center gap-3">
          {token ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition-colors shadow-lg shadow-indigo-600/25"
            >
              Open Dashboard
              <ArrowRight size={15} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition-colors shadow-lg shadow-indigo-600/25"
              >
                Get Started
                <ArrowRight size={15} />
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-24 space-y-24">
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold">
            <Zap size={13} />
            <span>Full Stack / MERN Interview Preparation Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Master Development &amp; Crack Technical Interviews
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            CodeVerse brings together 14 structured learning tracks, 7-part Q&amp;A guides with
            Gujarati explanations, a timed Quiz Arena, interactive JS/DSA playground, and visualizers
            in one clean MERN platform.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to={token ? "/dashboard/interviews" : "/register"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all"
            >
              Start Preparing Free
              <ArrowRight size={16} />
            </Link>
            <Link
              to={token ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 font-semibold text-sm text-zinc-200 transition-all"
            >
              {token ? "Go to Overview" : "Sign In"}
            </Link>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-3xl mx-auto">
            {[
              { value: String(INTERVIEW_ROADMAP.length), label: "Roadmap Tracks" },
              { value: String(ALL_INTERVIEW_QUESTIONS.length), label: "Interview Q&As" },
              { value: String(structuredCount), label: "7-Part Guides" },
              { value: "3", label: "Difficulty Levels" },
            ].map((s) => (
              <div
                key={s.label}
                className="p-4 rounded-2xl bg-[#18181b]/50 border border-zinc-800/80"
              >
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-zinc-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold">Everything You Need in One Place</h2>
            <p className="text-sm text-zinc-400 mt-2">
              Designed for freshers, 2–3 year developers, and experienced MERN engineers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl bg-[#18181b]/40 border border-zinc-800/80 hover:border-indigo-500/35 transition-colors space-y-3"
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${f.color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-white text-base">{f.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 14-Track Preview */}
        <section className="rounded-3xl bg-[#18181b]/35 border border-zinc-800/80 p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold">Complete 14-Track Interview Roadmap</h2>
              <p className="text-sm text-zinc-400 mt-1">
                From Web Fundamentals to Production MERN Architecture &amp; HR Preparation.
              </p>
            </div>
            <Link
              to={token ? "/dashboard/interviews" : "/register"}
              className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
            >
              Explore Roadmap <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {INTERVIEW_ROADMAP.map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800/70"
              >
                <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-mono text-zinc-500">
                  {String(t.order).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-zinc-200 truncate">{t.shortTitle}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
