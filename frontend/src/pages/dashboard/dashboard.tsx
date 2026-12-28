import { Suspense, useState, useEffect, useMemo, useCallback } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/shared/store/auth.store";
import { api } from "@/shared/api/api";
import { ALL_INTERVIEW_QUESTIONS, INTERVIEW_ROADMAP } from "@/entities/interview";
import { staticCourses, staticTopics, staticRevisions } from "@/shared/data/staticData";
import { DashboardContext, type DashboardSearchTarget } from "./dashboard-context";
import toast from "react-hot-toast";
import {
  LogOut,
  BookOpen,
  Zap,
  HelpCircle,
  Terminal,
  FileCode2,
  Server,
  FileText,
  Video,
  Award,
  TrendingUp,
  Menu,
  Search,
  X,
  LayoutDashboard,
  Target,
  Code2,
  Sun,
  Moon,
  Command,
} from "lucide-react";

interface SearchItem extends DashboardSearchTarget {
  subtitle: string;
  path: string;
}

const THEME_STORAGE_KEY = "codeverse_theme";

const getText = (value: unknown) => (typeof value === "string" ? value : "");

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { logout, user, token } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");
  const [apiSearchItems, setApiSearchItems] = useState<SearchItem[]>([]);
  const [searchTarget, setSearchTarget] = useState<DashboardSearchTarget | null>(null);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Load dynamic search items from API (gracefully supplements static index)
  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    const loadApiIndex = async () => {
      const results = await Promise.allSettled([
        api.get("/modules/git-commands"),
        api.get("/modules/pdfs"),
        api.get("/modules/videos"),
      ]);
      if (cancelled) return;

      const items: SearchItem[] = [];
      if (results[0].status === "fulfilled") {
        const list = results[0].value.data.data || [];
        for (const item of Array.isArray(list) ? list : []) {
          items.push({
            id: getText(item._id),
            title: getText(item.command),
            subtitle: `Git · ${getText(item.category)}`,
            path: "/dashboard/git",
            kind: "git-command",
          });
        }
      }
      if (results[1].status === "fulfilled") {
        const list = results[1].value.data.data || [];
        for (const item of Array.isArray(list) ? list : []) {
          items.push({
            id: getText(item._id),
            title: getText(item.title),
            subtitle: `PDF · ${getText(item.category)}`,
            path: "/dashboard/pdfs",
            kind: "pdf",
          });
        }
      }
      if (results[2].status === "fulfilled") {
        const list = results[2].value.data.data || [];
        for (const item of Array.isArray(list) ? list : []) {
          items.push({
            id: getText(item._id),
            title: getText(item.title),
            subtitle: `Video · ${getText(item.playlistName)}`,
            path: "/dashboard/youtube",
            kind: "video",
          });
        }
      }
      setApiSearchItems(items);
    };

    loadApiIndex();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const staticSearchItems = useMemo<SearchItem[]>(() => {
    return [
      ...INTERVIEW_ROADMAP.map((topic) => ({
        id: topic.id,
        title: `${topic.order}. ${topic.title}`,
        subtitle: `Interview Track · ${topic.subtopics.length} subtopics`,
        path: `/dashboard/interviews/${topic.id}`,
        kind: "roadmap-topic",
      })),
      ...ALL_INTERVIEW_QUESTIONS.map((q) => ({
        id: q._id,
        title: q.question,
        subtitle: `Interview · ${q.category}`,
        path: `/dashboard/interviews/${q.roadmapId}`,
        kind: "interview",
      })),
      ...staticCourses.map((c) => ({
        id: c._id,
        title: c.title,
        subtitle: "Course",
        path: "/dashboard/courses",
        kind: "course",
      })),
      ...staticTopics.map((t) => ({
        id: t._id,
        title: t.title,
        subtitle: `Course Topic · ${t.course.title}`,
        path: "/dashboard/courses",
        kind: "topic",
      })),
      ...staticRevisions.map((r) => ({
        id: r._id,
        title: r.title,
        subtitle: `Revision · ${r.category}`,
        path: "/dashboard/revisions",
        kind: "revision",
      })),
    ];
  }, []);

  const filteredSearchItems = useMemo(() => {
    const query = quickSearch.trim().toLowerCase();
    const pool = [...staticSearchItems, ...apiSearchItems];
    if (!query) return pool.slice(0, 8);
    return pool
      .filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(query))
      .slice(0, 10);
  }, [quickSearch, staticSearchItems, apiSearchItems]);

  const openSearchItem = useCallback(
    (item: SearchItem) => {
      setSearchTarget(
        item.kind === "roadmap-topic" ? null : { id: item.id, title: item.title, kind: item.kind }
      );
      navigate(item.path);
      setQuickSearch("");
      setPaletteOpen(false);
      setMobileMenuOpen(false);
    },
    [navigate]
  );

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // clear local state regardless
    }
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const navItems = [
    { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/interviews", label: "Interview Q&A", icon: HelpCircle },
    { to: "/dashboard/quiz", label: "Quiz Arena", icon: Target },
    { to: "/dashboard/playground", label: "JS Playground", icon: Code2 },
    { to: "/dashboard/courses", label: "Learning Tracker", icon: BookOpen },
    { to: "/dashboard/revisions", label: "Quick Revisions", icon: Zap },
    { to: "/dashboard/git", label: "Git Commands", icon: Terminal },
    { to: "/dashboard/mern-setup", label: "MERN Setup", icon: FileCode2 },
    { to: "/dashboard/deployment", label: "Deployment Guides", icon: Server },
    { to: "/dashboard/pdfs", label: "PDF Downloads", icon: FileText },
    { to: "/dashboard/youtube", label: "YouTube Playlists", icon: Video },
    { to: "/dashboard/resume", label: "Resume Builder", icon: Award },
  ];

  if (user?.role === "admin") {
    navItems.push({ to: "/dashboard/admin", label: "Admin Analytics", icon: TrendingUp });
  }

  const contextValue = useMemo(
    () => ({
      searchTarget,
      clearSearchTarget: () => setSearchTarget(null),
      openCommandPalette: () => setPaletteOpen(true),
    }),
    [searchTarget]
  );

  const renderNavLinks = (onItemClick?: () => void) => (
    <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => {
              setSearchTarget(null);
              onItemClick?.();
            }}
            className={({ isActive }) =>
              `w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? "bg-indigo-600 border border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                  : theme === "dark"
                  ? "text-zinc-400 hover:text-white hover:bg-zinc-900/60 border border-transparent"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-transparent"
              }`
            }
          >
            <Icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  const isDark = theme === "dark";

  return (
    <DashboardContext.Provider value={contextValue}>
      <div
        className={`relative min-h-screen font-sans flex overflow-hidden transition-colors ${
          isDark ? "bg-[#09090b] text-[#fafafa]" : "bg-zinc-50 text-zinc-900"
        }`}
      >
        {/* Background Gradients */}
        {isDark && (
          <>
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />
          </>
        )}

        {/* Desktop Sidebar */}
        <aside
          className={`hidden md:flex flex-col w-64 border-r backdrop-blur-md z-30 h-screen sticky top-0 flex-shrink-0 ${
            isDark
              ? "bg-[#09090b]/85 border-zinc-800/70"
              : "bg-white/90 border-zinc-200"
          }`}
        >
          <div className="h-16 flex items-center justify-between px-5 border-b border-zinc-800/40">
            <NavLink to="/" className="flex items-center space-x-2.5">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 font-bold text-sm">
                CV
              </span>
              <span className="font-extrabold tracking-wide">CodeVerse</span>
            </NavLink>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isDark
                  ? "border-zinc-800 text-zinc-400 hover:text-amber-300 hover:bg-zinc-900"
                  : "border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          {/* Cmd+K Search Trigger */}
          <div className="px-4 pt-4">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                isDark
                  ? "bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-indigo-500/50 hover:text-zinc-200"
                  : "bg-zinc-100 border-zinc-200 text-zinc-600 hover:border-indigo-400 hover:text-zinc-900"
              }`}
            >
              <span className="flex items-center gap-2">
                <Search size={14} />
                <span>Quick Search...</span>
              </span>
              <span
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                  isDark
                    ? "bg-zinc-800/70 border-zinc-700/60 text-zinc-400"
                    : "bg-white border-zinc-300 text-zinc-600 shadow-xs"
                }`}
              >
                <Command size={10} />K
              </span>
            </button>
          </div>

          {renderNavLinks()}

          {/* User Profile & Logout */}
          <div
            className={`p-4 border-t flex flex-col space-y-3 ${
              isDark ? "border-zinc-800/60 bg-zinc-950/30" : "border-zinc-200 bg-zinc-50"
            }`}
          >
            <div className="px-2">
              <span className="text-xs font-bold block truncate">{user?.name || "Developer"}</span>
              <span className="text-[10px] text-zinc-500 block truncate">{user?.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className={`w-full flex items-center justify-center space-x-2 px-4 py-2 border text-xs rounded-xl transition-all cursor-pointer font-medium ${
                isDark
                  ? "border-zinc-800 hover:border-rose-500/50 hover:bg-rose-950/20 text-zinc-400 hover:text-rose-400"
                  : "border-zinc-300 bg-white hover:border-rose-400 hover:bg-rose-50 text-zinc-700 hover:text-rose-600"
              }`}
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          {/* Mobile Header */}
          <header
            className={`md:hidden sticky top-0 z-40 w-full border-b backdrop-blur-md h-16 flex items-center justify-between px-4 ${
              isDark ? "border-zinc-800/60 bg-[#09090b]/85" : "border-zinc-200 bg-white/90"
            }`}
          >
            <NavLink to="/dashboard" className="flex items-center space-x-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 font-bold text-xs">
                CV
              </span>
              <span className="font-extrabold tracking-wide text-sm">CodeVerse</span>
            </NavLink>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="p-2 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Open quick search"
              >
                <Search size={17} />
              </button>
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                className="p-2 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </header>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div
              className={`md:hidden fixed inset-0 z-50 flex flex-col p-5 space-y-4 ${
                isDark ? "bg-[#09090b]/95" : "bg-white"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`font-extrabold text-lg ${isDark ? "text-white" : "text-zinc-900"}`}>
                  CodeVerse Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-1.5 border rounded-lg cursor-pointer ${
                    isDark
                      ? "border-zinc-800 text-zinc-400 hover:text-white"
                      : "border-zinc-300 text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  <X size={20} />
                </button>
              </div>
              {renderNavLinks(() => setMobileMenuOpen(false))}
              <div className={`border-t pt-4 space-y-3 ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
                <div className="px-2">
                  <span className={`text-sm font-bold block ${isDark ? "text-white" : "text-zinc-900"}`}>
                    {user?.name}
                  </span>
                  <span className="text-xs text-zinc-500 block truncate">{user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className={`w-full flex items-center justify-center space-x-2 px-4 py-3 border rounded-xl cursor-pointer font-medium ${
                    isDark
                      ? "border-zinc-800 text-zinc-400 hover:text-rose-400"
                      : "border-zinc-300 text-zinc-700 hover:text-rose-600 hover:bg-rose-50"
                  }`}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {/* Active Route Module */}
          <main className="flex-1 overflow-y-auto px-5 py-7 md:p-9 max-w-7xl w-full mx-auto">
            <Suspense
              fallback={
                <div className="space-y-4 animate-pulse">
                  <div className="h-8 w-56 rounded-xl bg-zinc-800/60" />
                  <div className="h-4 w-96 max-w-full rounded-lg bg-zinc-800/40" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    <div className="h-32 rounded-2xl bg-zinc-800/40" />
                    <div className="h-32 rounded-2xl bg-zinc-800/40" />
                    <div className="h-32 rounded-2xl bg-zinc-800/40" />
                  </div>
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </main>
        </div>

        {/* Command Palette Modal (Cmd/Ctrl + K) */}
        {paletteOpen && (
          <div
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden ${
                isDark
                  ? "border-zinc-800 bg-[#111114]"
                  : "border-zinc-200 bg-white"
              }`}
            >
              <div
                className={`flex items-center gap-3 px-4 py-3.5 border-b ${
                  isDark ? "border-zinc-800" : "border-zinc-200"
                }`}
              >
                <Search size={18} className="text-indigo-500 flex-shrink-0" />
                <input
                  autoFocus
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Jump to any track, interview Q&A, course, or Git command..."
                  className={`flex-1 bg-transparent text-sm outline-none ${
                    isDark
                      ? "text-white placeholder-zinc-500"
                      : "text-zinc-900 placeholder-zinc-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className={`text-[11px] px-2 py-0.5 rounded border cursor-pointer ${
                    isDark
                      ? "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                      : "bg-zinc-100 border-zinc-300 text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  ESC
                </button>
              </div>

              <div
                className={`max-h-96 overflow-y-auto divide-y ${
                  isDark ? "divide-zinc-800/60" : "divide-zinc-200"
                }`}
              >
                {filteredSearchItems.map((item) => (
                  <button
                    key={`${item.kind}-${item.id}`}
                    type="button"
                    onClick={() => openSearchItem(item)}
                    className={`w-full px-4 py-3 text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isDark ? "hover:bg-indigo-600/15" : "hover:bg-indigo-50"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block truncate text-sm font-semibold ${
                          isDark ? "text-white" : "text-zinc-900"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`block truncate text-xs mt-0.5 ${
                          isDark ? "text-zinc-400" : "text-zinc-500"
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md border flex-shrink-0 ${
                        isDark
                          ? "bg-zinc-900 border-zinc-800 text-zinc-400"
                          : "bg-zinc-100 border-zinc-200 text-zinc-600"
                      }`}
                    >
                      {item.kind}
                    </span>
                  </button>
                ))}
                {filteredSearchItems.length === 0 && (
                  <div className="py-10 text-center text-sm text-zinc-500">
                    No matching items found.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardContext.Provider>
  );
}
