import { useState, useEffect } from "react";
import { 
  Check, 
  Sparkles, 
  Upload, 
  FileText, 
  Trash2, 
  Edit3, 
  Eye, 
  Download, 
  Plus, 
  X, 
  AlertCircle,
  FileCheck,
  Calendar
} from "lucide-react";

interface SavedResume {
  id: string;
  title: string;
  targetRole: string;
  fileName: string;
  fileSize: string;
  fileData: string; // Base64 data URL
  uploadDate: string;
  notes?: string;
}

interface Item {
  id: number;
  label: string;
  category: "formatting" | "sections" | "content";
  tip: string;
}

export default function ResumeModule() {
  const [checkedIds, setCheckedIds] = useState<number[]>([]);
  const [resumes, setResumes] = useState<SavedResume[]>([]);
  
  // Upload & Edit Modal State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editingResume, setEditingResume] = useState<SavedResume | null>(null);
  const [previewResume, setPreviewResume] = useState<SavedResume | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string; data: string } | null>(null);
  const [formError, setFormError] = useState("");

  // Load saved resumes from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("codeverse_user_resumes");
    if (saved) {
      try {
        setResumes(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading resumes from localStorage", e);
      }
    } else {
      // Default demo resume if empty
      const demoResume: SavedResume = {
        id: "demo-1",
        title: "MERN Stack Developer Resume",
        targetRole: "Full Stack / React Developer",
        fileName: "MERN_Stack_Resume_2026.pdf",
        fileSize: "245 KB",
        fileData: "",
        uploadDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        notes: "Tailored for senior MERN & React position interviews."
      };
      setResumes([demoResume]);
    }
  }, []);

  // Save to localStorage safely when resumes state changes
  const updateResumesState = (newResumes: SavedResume[]) => {
    setResumes(newResumes);
    try {
      localStorage.setItem("codeverse_user_resumes", JSON.stringify(newResumes));
    } catch {
      // Browser storage quota exceeded — keep metadata without large base64 fileData
      const stripped = newResumes.map((r) => ({ ...r, fileData: "" }));
      try {
        localStorage.setItem("codeverse_user_resumes", JSON.stringify(stripped));
      } catch {
        // ignore storage errors
      }
      setFormError(
        "Browser storage limit reached for large PDFs. Metadata was saved without the embedded file — keep PDFs under ~1.5 MB or use cloud storage."
      );
    }
  };

  const checkList: Item[] = [
    {
      id: 1,
      label: "One Page Limit",
      category: "formatting",
      tip: "Keep it strictly to 1 page unless you have 5+ years of relevant experience."
    },
    {
      id: 2,
      label: "Contact Links (GitHub, LinkedIn)",
      category: "formatting",
      tip: "Ensure hyperlinks are clickable and link directly to updated profiles."
    },
    {
      id: 3,
      label: "Summary/Objective Statement",
      category: "sections",
      tip: "Include a short 2-3 sentence overview highlighting your core stack (e.g. MERN) and target role."
    },
    {
      id: 4,
      label: "Technical Skills (Grouped)",
      category: "sections",
      tip: "Group skills: Languages (JS, TS), Frameworks (React, Node), Databases (MongoDB)."
    },
    {
      id: 5,
      label: "Projects Section (with Links)",
      category: "sections",
      tip: "Include 2-3 main full-stack projects with GitHub links and hosted links."
    },
    {
      id: 6,
      label: "Use Action Verbs",
      category: "content",
      tip: "Begin bullet points with action verbs: 'Developed', 'Optimized', 'Architected' instead of 'Responsible for'."
    },
    {
      id: 7,
      label: "Quantify Results",
      category: "content",
      tip: "Instead of 'Improved speed', write 'Optimized response latency by 35% through Redis caching'."
    }
  ];

  const handleCheck = (id: number) => {
    setCheckedIds(
      checkedIds.includes(id) ? checkedIds.filter((item) => item !== id) : [...checkedIds, id]
    );
  };

  const percentage = Math.round((checkedIds.length / checkList.length) * 100);

  const getRank = (score: number) => {
    if (score < 40) return { title: "Draft", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" };
    if (score < 80) return { title: "Good", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
    return { title: "ATS Ready!", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
  };

  const rank = getRank(percentage);

  // File Change Handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setFormError("File size exceeds 5MB limit.");
      return;
    }

    setFormError("");
    const reader = new FileReader();
    reader.onload = () => {
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${Math.round(file.size / 1024)} KB`;

      setSelectedFile({
        name: file.name,
        size: sizeStr,
        data: reader.result as string
      });
    };
    reader.readAsDataURL(file);
  };

  // Open Upload Modal
  const openUploadModal = () => {
    setEditingResume(null);
    setTitle("");
    setTargetRole("");
    setNotes("");
    setSelectedFile(null);
    setFormError("");
    setIsUploadOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (resume: SavedResume) => {
    setEditingResume(resume);
    setTitle(resume.title);
    setTargetRole(resume.targetRole);
    setNotes(resume.notes || "");
    setSelectedFile(resume.fileData ? { name: resume.fileName, size: resume.fileSize, data: resume.fileData } : null);
    setFormError("");
    setIsUploadOpen(true);
  };

  // Save / Update Resume (Create & Update)
  const handleSaveResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Please enter a resume title.");
      return;
    }

    if (!editingResume && !selectedFile) {
      setFormError("Please select a resume file (PDF/Doc).");
      return;
    }

    if (editingResume) {
      // Update
      const updatedList = resumes.map((r) => {
        if (r.id === editingResume.id) {
          return {
            ...r,
            title: title.trim(),
            targetRole: targetRole.trim() || "Full Stack Developer",
            notes: notes.trim(),
            fileName: selectedFile ? selectedFile.name : r.fileName,
            fileSize: selectedFile ? selectedFile.size : r.fileSize,
            fileData: selectedFile ? selectedFile.data : r.fileData
          };
        }
        return r;
      });
      updateResumesState(updatedList);
    } else {
      // Create
      const newResume: SavedResume = {
        id: "res-" + Date.now(),
        title: title.trim(),
        targetRole: targetRole.trim() || "MERN Stack Developer",
        fileName: selectedFile?.name || "Resume.pdf",
        fileSize: selectedFile?.size || "150 KB",
        fileData: selectedFile?.data || "",
        uploadDate: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        notes: notes.trim()
      };
      updateResumesState([newResume, ...resumes]);
    }

    setIsUploadOpen(false);
  };

  // Delete Resume (Delete)
  const handleDeleteResume = (id: string) => {
    if (confirm("Are you sure you want to delete this resume?")) {
      const updated = resumes.filter((r) => r.id !== id);
      updateResumesState(updated);
    }
  };

  // Download Resume
  const handleDownload = (resume: SavedResume) => {
    if (!resume.fileData) {
      alert("Demo file: Upload your own PDF to test live file downloading!");
      return;
    }
    const link = document.createElement("a");
    link.href = resume.fileData;
    link.download = resume.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header & Scorecard */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Resume Manager & ATS Optimizer
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Upload, manage, and self-assess your resumes for MERN stack technical roles.
          </p>
        </div>

        {/* Scorecard Widget */}
        <div className="bg-[#18181b]/35 border border-zinc-800 rounded-2xl p-5 flex items-center space-x-5 min-w-[240px]">
          <div className="flex-1">
            <span className="text-xs text-zinc-500 font-semibold block">ATS Strength Score</span>
            <div className="w-full bg-zinc-950 h-2.5 rounded-full mt-2.5 overflow-hidden border border-zinc-800">
              <div
                className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <span className="text-xl font-black text-white block">{percentage}%</span>
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border mt-1 inline-block ${rank.color}`}>
              {rank.title}
            </span>
          </div>
        </div>
      </div>

      {/* Uploaded Resumes Section (CRUD) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileCheck className="text-indigo-400" size={20} />
            <h2 className="text-lg font-bold text-white">My Resumes</h2>
            <span className="text-xs px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-full font-mono">
              {resumes.length}
            </span>
          </div>

          <button
            onClick={openUploadModal}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
          >
            <Upload size={15} />
            <span>Upload New Resume</span>
          </button>
        </div>

        {/* Resumes Grid / List */}
        {resumes.length === 0 ? (
          <div className="border border-dashed border-zinc-800 rounded-2xl p-8 text-center space-y-3 bg-[#18181b]/10">
            <Upload className="mx-auto text-zinc-600" size={32} />
            <h3 className="text-zinc-300 font-medium text-sm">No resumes uploaded yet</h3>
            <p className="text-zinc-500 text-xs max-w-sm mx-auto">
              Upload your PDF or Word document resume to keep it saved for MERN Stack job applications.
            </p>
            <button
              onClick={openUploadModal}
              className="mt-2 inline-flex items-center space-x-2 px-4 py-2 bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl text-xs font-semibold hover:text-white transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Your First Resume</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-[#18181b]/35 border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl flex-shrink-0">
                        <FileText size={22} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm leading-snug group-hover:text-indigo-200 transition-colors">
                          {resume.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-xs text-indigo-400 font-medium">
                            {resume.targetRole}
                          </span>
                          <span className="text-zinc-600 text-xs">•</span>
                          <span className="text-xs text-zinc-400 flex items-center gap-1 font-medium">
                            <Calendar size={12} className="text-zinc-500" />
                            Uploaded: {resume.uploadDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => openEditModal(resume)}
                        title="Edit details"
                        className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-lg transition-all cursor-pointer"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => handleDeleteResume(resume.id)}
                        title="Delete resume"
                        className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {resume.notes && (
                    <p className="text-xs text-zinc-400 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-900 leading-relaxed">
                      {resume.notes}
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-3 border-t border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-zinc-400">{resume.fileName}</span>
                    <span>•</span>
                    <span>{resume.fileSize}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setPreviewResume(resume)}
                      className="flex items-center space-x-1 px-2.5 py-1 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-all cursor-pointer text-xs"
                    >
                      <Eye size={13} />
                      <span>Preview</span>
                    </button>
                    <button
                      onClick={() => handleDownload(resume)}
                      className="flex items-center space-x-1 px-2.5 py-1 bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg transition-all cursor-pointer text-xs"
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Checklist & Optimization Tips Section */}
      <div className="pt-6 border-t border-zinc-800/60">
        <h2 className="text-lg font-bold text-white mb-4">ATS Optimization Checklist</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Checklist Container */}
          <div className="lg:col-span-7 space-y-3">
            {checkList.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => handleCheck(item.id)}
                  className={`p-4 border rounded-xl flex items-start space-x-3.5 cursor-pointer transition-all select-none ${
                    isChecked
                      ? "bg-indigo-500/5 border-indigo-500/30 text-zinc-300"
                      : "bg-[#18181b]/20 border-zinc-800/80 hover:border-zinc-700/80 text-zinc-400"
                  }`}
                >
                  <div
                    className={`w-5.5 h-5.5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      isChecked
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {isChecked && <Check size={12} />}
                  </div>

                  <div className="min-w-0">
                    <h4 className={`text-sm font-semibold leading-relaxed ${isChecked ? "text-zinc-500 line-through" : "text-white"}`}>
                      {item.label}
                    </h4>
                    <p className="text-xs text-zinc-500 mt-1">{item.tip}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tips box side pane */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#18181b]/30 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-400" />
                Pro Tips: Project Bullet Format
              </h3>

              <div className="space-y-3.5 text-xs text-zinc-400">
                <p>
                  Structure your project points using the{" "}
                  <span className="font-semibold text-zinc-300">X-Y-Z formula</span>:
                </p>
                <div className="bg-black/35 p-3.5 border border-zinc-900 rounded-xl font-mono text-zinc-300 leading-relaxed">
                  Accomplished <span className="text-emerald-400">[X]</span> as measured by <span className="text-amber-400">[Y]</span>, by doing <span className="text-indigo-400">[Z]</span>.
                </div>
                <ul className="space-y-2">
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400 mt-0.5">•</span>
                    <span>Avoid generic lists of tech tools. Frame them inside user problems and solutions.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400 mt-0.5">•</span>
                    <span>Keep descriptions under 3 bullets per project. Keep it punchy!</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Upload & Edit Resume */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#121214] border border-zinc-800 rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setIsUploadOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div>
              <h3 className="text-lg font-bold text-white">
                {editingResume ? "Edit Resume Details" : "Upload Resume"}
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                {editingResume ? "Update details for your saved resume." : "Add a PDF/Doc resume to your MERN Stack portfolio manager."}
              </p>
            </div>

            {formError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-center space-x-2">
                <AlertCircle size={14} className="flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveResume} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-300 mb-1.5">Resume Title *</label>
                <input
                  type="text"
                  placeholder="e.g. MERN Stack Senior Resume 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-900/80 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-all placeholder-zinc-500 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1.5">Target Role / Tech Stack</label>
                <input
                  type="text"
                  placeholder="e.g. Full Stack Developer (React / Node.js)"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-900/80 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-all placeholder-zinc-500 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1.5">Select Resume File (PDF / DOCX)</label>
                <div className="border border-dashed border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 p-4 rounded-xl text-center space-y-2 relative">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Upload className="mx-auto text-zinc-500" size={24} />
                  {selectedFile ? (
                    <div className="text-indigo-400 font-medium">
                      Selected: {selectedFile.name} ({selectedFile.size})
                    </div>
                  ) : (
                    <div>
                      <p className="text-zinc-300 font-medium">Click or Drag & Drop your resume here</p>
                      <p className="text-zinc-500 text-[11px] mt-0.5">PDF or Word files up to 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1.5">Notes / Tailoring Info (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Tailored for startups with heavy focus on React & GraphQL..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-zinc-900/80 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 transition-all placeholder-zinc-500 text-xs"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-zinc-800/80">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl font-semibold cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-600/20 cursor-pointer transition-all"
                >
                  {editingResume ? "Save Changes" : "Upload & Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Preview Resume */}
      {previewResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#121214] border border-zinc-800 rounded-2xl w-full max-w-3xl h-[85vh] flex flex-col overflow-hidden shadow-2xl relative">
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText size={20} className="text-indigo-400" />
                <div>
                  <h3 className="font-bold text-white text-sm">{previewResume.title}</h3>
                  <p className="text-xs text-zinc-400">{previewResume.fileName} • {previewResume.fileSize}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleDownload(previewResume)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-500 transition-colors cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>
                <button
                  onClick={() => setPreviewResume(null)}
                  className="p-1.5 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-950 p-4 flex items-center justify-center overflow-auto">
              {previewResume.fileData ? (
                previewResume.fileData.startsWith("data:application/pdf") ? (
                  <iframe
                    src={previewResume.fileData}
                    className="w-full h-full rounded-xl border border-zinc-800"
                    title="PDF Preview"
                  />
                ) : (
                  <div className="text-center space-y-3 p-8">
                    <FileText size={48} className="mx-auto text-indigo-400" />
                    <p className="text-zinc-300 font-medium text-sm">
                      Preview ready for {previewResume.fileName}
                    </p>
                    <button
                      onClick={() => handleDownload(previewResume)}
                      className="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl"
                    >
                      Download File to View Content
                    </button>
                  </div>
                )
              ) : (
                <div className="text-center space-y-3 p-8 max-w-md">
                  <FileText size={48} className="mx-auto text-zinc-600" />
                  <h4 className="text-zinc-200 font-bold text-sm">Demo Resume Entry</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    This is a sample resume entry. You can upload your own PDF/Word resume file using the "Upload New Resume" button to enable full live PDF preview and download capabilities!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
