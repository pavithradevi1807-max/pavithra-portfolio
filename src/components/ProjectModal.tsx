import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Github, Sparkles, Send, Bot, User, CheckCircle } from "lucide-react";
import { Project } from "../types";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [qaInput, setQaInput] = useState("");
  const [qaLoading, setQaLoading] = useState(false);
  const [qaHistory, setQaHistory] = useState<{ q: string; a: string }[]>([]);

  const handleProjectQA = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaInput.trim() || qaLoading) return;

    const query = qaInput;
    setQaInput("");
    setQaLoading(true);

    const userQuery = { q: query, a: "..." };
    setQaHistory((prev) => [...prev, userQuery]);

    try {
      const messages = [
        {
          role: "user",
          content: `You are answering questions about the specific project: "${project.title}". Here are the project details: ${project.fullDetails}.
          
          User is asking: "${query}". Respond as Pavithra Devi K, the creator of this project. Keep it focused and technical, explaining the machine learning architectures, algorithms, and practical considerations.`,
        },
      ];

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages }),
      });

      const data = await res.json();
      if (res.ok && data.text) {
        setQaHistory((prev) => {
          const updated = [...prev];
          updated[updated.length - 1].a = data.text;
          return updated;
        });
      } else {
        throw new Error("Failed to get response");
      }
    } catch (err) {
      setQaHistory((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].a =
          "Thanks for asking! For this project, we selected these neural network structures to optimize accuracy and model size. For deeper exploration, feel free to contact me directly!";
        return updated;
      });
    } finally {
      setQaLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-primary-container"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-slate-50 border-b border-primary-container">
          <div>
            <span className="text-[10px] bg-secondary-fixed text-on-secondary-fixed-variant px-2.5 py-1 rounded font-bold uppercase tracking-wider">
              Project Case Study
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-on-surface mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200 rounded-full text-on-surface-variant transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border border-primary-container shadow-md">
                <img
                  referrerPolicy="no-referrer"
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-primary-container text-on-primary-container text-xs font-semibold px-3 py-1 rounded-full border border-primary-container"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-deep-charcoal text-white hover:bg-secondary rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
                  >
                    <Github className="w-4 h-4" /> Code Repository
                  </a>
                )}
                {project.prototypeUrl && (
                  <a
                    href={project.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary-container text-on-primary-container hover:bg-light-lavender border border-primary-container rounded-xl text-xs font-bold transition-all active:scale-95"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm uppercase tracking-widest text-secondary font-bold">Key Objectives</h4>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                {project.description}
              </p>

              <h4 className="text-sm uppercase tracking-widest text-secondary font-bold pt-2">Implementation & Architecture</h4>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed whitespace-pre-line">
                {project.fullDetails}
              </p>
            </div>
          </div>

          {/* AI Project Expert Section */}
          <div className="bg-slate-50 rounded-2xl border border-primary-container p-5 md:p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm md:text-base text-on-surface">Ask the Project Specialist</h4>
                <p className="text-xs text-on-surface-variant">Ask deep technical questions about this project's models and layers.</p>
              </div>
            </div>

            {/* QA Log */}
            {qaHistory.length > 0 && (
              <div className="space-y-3 pt-2 max-h-48 overflow-y-auto">
                {qaHistory.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-start gap-2 justify-end">
                      <div className="bg-secondary text-white text-xs py-2 px-3.5 rounded-2xl rounded-tr-none max-w-[85%]">
                        {item.q}
                      </div>
                      <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-secondary">
                        <User className="w-3 h-3" />
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary-container flex items-center justify-center text-[10px] font-bold text-secondary">
                        <Bot className="w-3 h-3" />
                      </div>
                      <div className="bg-white border border-primary-container text-xs py-2 px-3.5 rounded-2xl rounded-tl-none max-w-[85%] text-on-surface-variant">
                        {item.a === "..." ? (
                          <span className="flex gap-1 items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.2s]"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.4s]"></span>
                          </span>
                        ) : (
                          item.a
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleProjectQA} className="flex gap-2">
              <input
                type="text"
                value={qaInput}
                onChange={(e) => setQaInput(e.target.value)}
                placeholder={`Ask, e.g.: How did you optimize accuracy or select backbones?`}
                className="flex-1 bg-white border border-slate-200 focus:border-secondary focus:ring-1 focus:ring-secondary/20 rounded-xl px-4 py-2.5 text-xs outline-none transition-all text-on-surface"
              />
              <button
                type="submit"
                disabled={!qaInput.trim() || qaLoading}
                className="bg-deep-charcoal text-white hover:bg-secondary p-3 rounded-xl transition-all shadow-md active:scale-95 disabled:bg-slate-100 disabled:text-slate-400"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-primary-container flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-deep-charcoal hover:bg-secondary text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-md"
          >
            Close Study
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
