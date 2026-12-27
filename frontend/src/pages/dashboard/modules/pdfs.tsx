import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/shared/api/api";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Download, FileText, ExternalLink, Search } from "lucide-react";
import toast from "react-hot-toast";

interface PdfResource {
  _id: string;
  title: string;
  description: string;
  pdfUrl: string;
  category: string;
}

interface PdfsModuleProps {
  initialSearch?: string;
}

export default function PdfsModule({ initialSearch }: PdfsModuleProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 150);

  const { data: pdfs = [], isLoading, isError } = useQuery<PdfResource[]>({
    queryKey: ["pdfs"],
    queryFn: async () => {
      const res = await api.get("/modules/pdfs");
      return Array.isArray(res.data?.data) ? res.data.data : [];
    },
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (isError) toast.error("Failed to load PDF resources.");
  }, [isError]);

  useEffect(() => {
    if (initialSearch) setSearchTerm(initialSearch);
  }, [initialSearch]);

  const filteredPdfs = pdfs.filter((pdf) => {
    const q = debouncedSearch.trim().toLowerCase();
    return (
      !q ||
      pdf.title.toLowerCase().includes(q) ||
      pdf.category.toLowerCase().includes(q) ||
      pdf.description.toLowerCase().includes(q)
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-9 w-56 rounded-xl bg-zinc-800/60" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-zinc-800/40" />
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
            PDF Downloads
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Curated cheat sheets, notes, and printable interview guides.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search PDFs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#18181b]/40 border border-zinc-800 focus:border-indigo-500/60 rounded-xl text-sm text-white focus:outline-none transition-all placeholder-zinc-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPdfs.map((pdf) => (
          <div
            key={pdf._id}
            className="p-5 bg-[#18181b]/40 border border-zinc-800/80 rounded-2xl hover:border-indigo-500/40 transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <FileText size={18} />
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                  {pdf.category}
                </span>
              </div>
              <h3 className="font-bold text-white text-base">{pdf.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{pdf.description}</p>
            </div>

            <a
              href={pdf.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-all"
            >
              <Download size={14} />
              <span>Open PDF</span>
              <ExternalLink size={12} />
            </a>
          </div>
        ))}
      </div>

      {filteredPdfs.length === 0 && (
        <div className="py-16 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
          No PDF resources found.
        </div>
      )}
    </div>
  );
}
