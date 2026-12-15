import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Download, Printer, Mail, Phone, MapPin, GraduationCap, Check } from "lucide-react";
import { EDUCATION, PERSONAL_INFO, PROJECTS, SKILL_GROUPS } from "../data";
import { generateResumePdf } from "../utils/resumePdf";

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await generateResumePdf();
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 16 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#fcf8f9] rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-[#e6e6fa]"
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap justify-between items-center gap-3 px-6 py-4 bg-white border-b border-[#e6e6fa]">
          <div>
            <span className="text-[10px] bg-[#e6e6fa] text-[#4d41df] px-2.5 py-1 rounded font-bold uppercase tracking-wider">
              Curriculum Vitae
            </span>
            <h3 className="text-lg font-bold text-[#1b1b1c] mt-1">
              {PERSONAL_INFO.name} — Resume
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-[#e6e6fa] hover:bg-[#dcd9f8] text-[#1b1b1c] rounded-xl text-xs font-bold transition-all active:scale-95"
            >
              <Printer className="w-3.5 h-3.5 text-[#4d41df]" />
              Print
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#1b1b1c] hover:bg-[#4d41df] text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-md disabled:opacity-70"
            >
              {downloaded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  PDF Saved
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  {downloading ? "Generating PDF..." : "Download PDF"}
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full text-[#46464c] transition-colors"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Paper Sheet */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100/70">
          <div
            id="printable-resume"
            className="bg-white max-w-[780px] mx-auto rounded-2xl shadow-lg border border-[#e6e6fa] p-6 sm:p-10 space-y-7 text-[#1b1b1c]"
          >
            {/* Resume Header with Photo */}
            <div className="flex flex-col-reverse sm:flex-row justify-between items-center sm:items-start gap-6 bg-[#f6f5ff] p-6 rounded-2xl border border-[#e6e6fa]">
              <div className="space-y-2.5 text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1b1b1c]">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm sm:text-base font-bold text-[#4d41df]">
                  {PERSONAL_INFO.role}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1.5 pt-1 text-xs text-[#46464c]">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#4d41df]" />
                    {PERSONAL_INFO.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#4d41df]" />
                    {PERSONAL_INFO.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#4d41df]" />
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              {/* Portrait Photo */}
              <div className="shrink-0">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-[3px] border-[#4d41df] shadow-md bg-white">
                  <img
                    src={PERSONAL_INFO.photo}
                    alt={`${PERSONAL_INFO.name} Resume Photo`}
                    className="w-full h-full object-cover scale-[1.09]"
                  />
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <section className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#4d41df] border-b border-[#e6e6fa] pb-1.5">
                Profile Summary
              </h2>
              <p className="text-xs sm:text-sm text-[#46464c] leading-relaxed">
                {PERSONAL_INFO.bioShort} {PERSONAL_INFO.bioLong}
              </p>
            </section>

            {/* Education */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#4d41df] border-b border-[#e6e6fa] pb-1.5">
                Education
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#e6e6fa] flex items-center justify-center text-[#4d41df] shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#1b1b1c]">{EDUCATION.institution}</h3>
                    <p className="text-xs text-[#46464c] font-medium">
                      {EDUCATION.degree} • {EDUCATION.expected}
                    </p>
                  </div>
                </div>
                <div className="sm:text-right pl-12 sm:pl-0">
                  <span className="inline-block bg-[#e6e6fa] text-[#4d41df] text-xs font-extrabold px-3 py-1 rounded-lg">
                    CGPA: {EDUCATION.cgpa}
                  </span>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#4d41df] border-b border-[#e6e6fa] pb-1.5">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="bg-[#fcf8f9] p-3.5 rounded-xl border border-[#e6e6fa]">
                    <h3 className="text-xs font-bold text-[#1b1b1c] mb-2">{group.name}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-white border border-[#e6e6fa] text-[#46464c] text-[11px] font-semibold px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Projects */}
            <section className="space-y-3.5">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#4d41df] border-b border-[#e6e6fa] pb-1.5">
                Featured AI & ML Projects
              </h2>
              <div className="space-y-3.5">
                {PROJECTS.map((project) => (
                  <div key={project.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#1b1b1c]">{project.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-bold text-[#4d41df] bg-[#e6e6fa] px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#46464c] leading-relaxed">
                      {project.fullDetails}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
