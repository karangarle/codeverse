import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/shared/api/api";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Search, ClipboardList, Check, Terminal } from "lucide-react";
import toast from "react-hot-toast";

interface GitCommand {
  _id: string;
  command: string;
  description: string;
  category: string;
  example?: string;
}

interface GitModuleProps {
  initialSearch?: string;
}

export default function GitModule({ initialSearch }: GitModuleProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 150);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: commands = [], isLoading, isError } = useQuery<GitCommand[]>({
    queryKey: ["git-commands"],
    queryFn: async () => {
      const res = await api.get("/modules/git-commands");
      return Array.isArray(res.data?.data) ? res.data.data : [];
    },
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (isError) toast.error("Failed to load Git commands.");
  }, [isError]);

  useEffect(() => {
    if (initialSearch) {
      setSearchTerm(initialSearch);
      setActiveCategory("All");
    }
  }, [initialSearch]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Command copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const categories = ["All", ...new Set(commands.map((c) => c.category))];

  const filteredCommands = commands.filter((c) => {
    const matchCategory = activeCategory === "All" || c.category === activeCategory;
    const q = debouncedSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      c.command.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-9 w-60 rounded-xl bg-zinc-800/60" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-36 rounded-2xl bg-zinc-800/40" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Git Commands
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Essential version control cheat sheet with one-click copy.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search git commands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#18181b]/40 border border-zinc-800 focus:border-indigo-500/60 rounded-xl text-sm text-white focus:outline-none transition-all placeholder-zinc-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pb-2 border-b border-zinc-800/60">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                : "bg-zinc-900/50 border-zinc-800/80 text-zinc-400 hover:border-zinc-700/80 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCommands.map((cmd) => (
          <div
            key={cmd._id}
            className="p-5 bg-[#18181b]/40 border border-zinc-800/80 rounded-2xl hover:border-zinc-700/60 transition-all space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-indigo-300 font-semibold">
                <Terminal size={14} />
                <span>{cmd.category}</span>
              </div>
              <button
                onClick={() => copyToClipboard(cmd.command, cmd._id)}
                className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Copy command"
              >
                {copiedId === cmd._id ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <ClipboardList size={14} />
                )}
              </button>
            </div>

            <pre className="p-3 rounded-xl bg-zinc-950/90 border border-zinc-800/80 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto">
              <code>{cmd.command}</code>
            </pre>

            <p className="text-sm text-zinc-300">{cmd.description}</p>

            {cmd.example && (
              <p className="text-xs text-zinc-500 font-mono">Example: {cmd.example}</p>
            )}
          </div>
        ))}
      </div>

      {filteredCommands.length === 0 && (
        <div className="py-16 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
          No Git commands found matching your filter.
        </div>
      )}
    </div>
  );
}
