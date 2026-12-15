import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Download,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Layers,
  Code,
  Cpu,
  Wrench,
  GraduationCap,
  Calendar,
  ChevronRight,
  Github,
  ExternalLink,
  MessageSquare,
  X,
  Phone,
  Terminal,
  Link as LinkIcon,
} from "lucide-react";

import { Project } from "./types";
import { PERSONAL_INFO, PROJECTS, SKILL_GROUPS, EDUCATION, QUICK_STATS } from "./data";
import CnnVisualizer from "./components/CnnVisualizer";
import GeminiChatTwin from "./components/GeminiChatTwin";
import ProjectModal from "./components/ProjectModal";
import ContactMessagesFeed from "./components/ContactMessagesFeed";
import LinkedInUpdates from "./components/LinkedInUpdates";
import ResumeModal from "./components/ResumeModal";
import { generateResumePdf } from "./utils/resumePdf";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setFormError("All fields are required.");
      return;
    }

    setFormLoading(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          message: formMessage,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setFormSuccess("Thank you! Your message has been sent directly to the server feed.");
        setFormName("");
        setFormEmail("");
        setFormMessage("");
        setRefreshTrigger((prev) => prev + 1);
      } else {
        throw new Error(data.error || "Failed to submit message.");
      }
    } catch (err: any) {
      setFormError(err.message || "An error occurred while sending your message.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleDownloadResume = () => {
    setIsResumeOpen(true);
    void generateResumePdf();
  };

  return (
    <div className="min-h-screen bg-[#fcf8f9] text-[#1b1b1c] font-sans selection:bg-[#e6e6fa] selection:text-[#4d41df] relative overflow-hidden">
      
      {/* Navigation Bar */}
      <header className="sticky top-0 w-full z-40 bg-[#fcf8f9]/75 backdrop-blur-xl border-b border-[#e6e6fa] shadow-sm">
        <nav className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-bold text-xl tracking-tight cursor-pointer text-[#1b1b1c]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Pavithra Devi K
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">About</a>
            <a href="#education" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">Education</a>
            <a href="#skills" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">Skills</a>
            <a href="#cnn-visualizer" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">CNN Playground</a>
            <a href="#projects" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">Projects</a>
            <a href="#contact" className="text-sm font-semibold text-[#46464c] hover:text-[#4d41df] transition-colors uppercase tracking-wider">Contact</a>
            
            <button 
              onClick={handleOpenResume}
              className="bg-[#1b1b1c] text-[#fcf8f9] hover:bg-[#4d41df] text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg active:scale-95 transition-all shadow-md"
            >
              Resume
            </button>
          </div>

          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="md:hidden flex items-center gap-1.5 px-4 py-2 bg-secondary text-white rounded-full text-xs font-bold active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Twin
          </button>
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-6 space-y-24 pt-12 pb-24">
        
        {/* Hero Section */}
        <section className="min-h-[calc(100vh-160px)] flex items-center relative overflow-hidden">
          {/* Decorative soft glowing blur */}
          <div className="absolute top-1/4 right-0 -z-10 w-[450px] h-[450px] bg-primary-container/45 rounded-full blur-[100px] opacity-60"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-[#e6e6fa] border border-[#dcd9da] text-[#4d41df] px-4 py-1.5 rounded-full">
                <Sparkles className="w-4 h-4 animate-spin [animation-duration:6s]" />
                <span className="text-xs uppercase tracking-widest font-bold">Available for Internships</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none text-[#1b1b1c]">
                Hi, I'm <span className="text-gradient">Pavithra Devi K</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-[#46464c] font-medium leading-relaxed max-w-xl">
                Artificial Intelligence & Machine Learning Student at SIT
              </p>
              
              <p className="text-[#46464c] text-sm md:text-base leading-relaxed max-w-lg">
                Passionate about optimization of Convolutional Neural Networks, medical computer vision architectures, and deploying highly quantized edge models.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button 
                  onClick={handleDownloadResume}
                  className="bg-[#1b1b1c] text-[#fcf8f9] hover:bg-[#4d41df] font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2"
                >
                  Download Resume 
                  <Download className="w-4 h-4" />
                </button>
                
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="bg-[#e6e6fa] text-[#1b1b1c] border border-[#e6e6fa] hover:border-[#4d41df] hover:text-[#4d41df] font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl active:scale-95 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#4d41df]" /> Talk to AI Twin
                </button>
              </div>
            </motion.div>

            {/* Profile Image Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[380px]">
                {/* Visual halo behind circular portrait */}
                <div className="absolute inset-0 bg-[#e6e6fa] rounded-full scale-[1.06] -z-10 opacity-80"></div>
                
                <div className="w-full aspect-square rounded-full overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src={PERSONAL_INFO.photo}
                    alt="Pavithra Devi K Portrait" 
                    className="w-full h-full object-cover scale-[1.09] transition-transform duration-700 hover:scale-[1.12]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-12 bg-white rounded-3xl p-8 md:p-12 border border-[#e6e6fa] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Persona</span>
              <h2 className="text-3xl font-extrabold text-[#1b1b1c] mt-2">About Me</h2>
              <div className="w-12 h-1 bg-[#4d41df] rounded-full mt-3"></div>
            </div>
            
            <div className="lg:col-span-8 space-y-6">
              <p className="text-base md:text-lg text-[#46464c] leading-relaxed">
                {PERSONAL_INFO.bioShort}
              </p>
              <p className="text-base md:text-lg text-[#46464c] leading-relaxed font-light">
                {PERSONAL_INFO.bioLong}
              </p>

              {/* Tag/Interest blocks */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {[
                  { title: "AI", label: "Interest" },
                  { title: "ML", label: "Domain" },
                  { title: "Python", label: "Core" },
                  { title: "Deep", label: "Learning" }
                ].map((interest, idx) => (
                  <div key={idx} className="p-4 bg-[#fcf8f9] rounded-2xl border border-[#e6e6fa] text-center hover:border-[#4d41df] transition-colors group">
                    <div className="text-lg font-bold text-[#1b1b1c] group-hover:text-[#4d41df] transition-colors">{interest.title}</div>
                    <div className="text-[10px] text-outline font-semibold uppercase tracking-wider mt-1">{interest.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Timeline</span>
            <h2 className="text-3xl font-extrabold text-[#1b1b1c]">Education</h2>
            <div className="w-12 h-1 bg-[#4d41df] rounded-full mx-auto"></div>
          </div>

          <div className="glass-card p-8 md:p-10 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-md border border-[#e6e6fa]">
            <div className="flex gap-6 items-start">
              <div className="w-16 h-16 bg-[#e6e6fa] rounded-2xl flex items-center justify-center text-[#4d41df] shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl md:text-2xl font-extrabold text-[#1b1b1c]">{EDUCATION.institution}</h3>
                <p className="text-base font-semibold text-[#4d41df]">{EDUCATION.degree}</p>
                
                <div className="flex items-center gap-3 text-xs text-[#46464c] font-medium pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {EDUCATION.expected}
                  </span>
                  <span>•</span>
                  <span>Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="text-center md:text-right border-t md:border-t-0 border-slate-100 pt-6 md:pt-0 w-full md:w-auto">
              <div className="text-4xl md:text-5xl font-extrabold text-gradient">{EDUCATION.cgpa}</div>
              <div className="text-xs uppercase tracking-widest font-bold text-[#46464c] mt-1.5">
                {EDUCATION.cgpaLabel}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Arsenal Section */}
        <section id="skills" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Tech Stack</span>
            <h2 className="text-3xl font-extrabold text-[#1b1b1c]">Technical Arsenal</h2>
            <div className="w-12 h-1 bg-[#4d41df] rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="glass-card p-8 rounded-2xl border border-[#e6e6fa] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 border-b border-[#e6e6fa] pb-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#e6e6fa] flex items-center justify-center text-[#4d41df]">
                      {group.iconName === "Code" && <Code className="w-5 h-5" />}
                      {group.iconName === "Cpu" && <Cpu className="w-5 h-5" />}
                      {group.iconName === "Wrench" && <Wrench className="w-5 h-5" />}
                    </div>
                    <h3 className="text-lg font-bold text-[#1b1b1c]">{group.name}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-[#e6e6fa] hover:bg-[#4d41df] hover:text-white transition-colors border border-[#e6e6fa] text-[#1b1b1c] text-xs font-semibold px-3.5 py-2 rounded-xl"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] text-outline font-mono mt-8 uppercase tracking-widest">
                  Verified Capability
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CNN Playground Visualizer Section */}
        <section className="space-y-6 pt-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Interactive Sandbox</span>
            <h2 className="text-3xl font-extrabold text-[#1b1b1c]">Convolutional Neural Net Builder</h2>
            <div className="w-12 h-1 bg-[#4d41df] rounded-full mx-auto"></div>
          </div>
          <CnnVisualizer />
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#e6e6fa] pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Showcase</span>
              <h2 className="text-3xl font-extrabold text-[#1b1b1c] mt-1">Featured Projects</h2>
              <p className="text-[#46464c] text-sm mt-1">Solving real-world problems with intelligent systems.</p>
            </div>
            
            <a 
              href="https://github.com/pavithradevik" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-[#4d41df] hover:underline text-sm font-bold uppercase tracking-wider"
            >
              All Projects <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div 
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col h-full border border-[#e6e6fa] group"
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img 
                    referrerPolicy="no-referrer"
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="bg-white hover:bg-slate-50 text-[#1b1b1c] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg active:scale-95 transition-all"
                    >
                      Examine Case Study
                    </button>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-[#1b1b1c] group-hover:text-[#4d41df] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[#46464c] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span 
                          key={tag} 
                          className="bg-[#e6e6fa] text-[#4d41df] text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-bold text-[#1b1b1c] hover:text-[#4d41df] transition-colors"
                      >
                        View Details
                      </button>
                      
                      <div className="flex gap-2">
                        {project.githubUrl && (
                          <a 
                            href={project.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-2 border border-[#e6e6fa] hover:bg-slate-50 text-[#46464c] hover:text-black rounded-full transition-all"
                            title="GitHub Repo"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.prototypeUrl && (
                          <a 
                            href={project.prototypeUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-2 border border-[#e6e6fa] hover:bg-slate-50 text-[#46464c] hover:text-[#4d41df] rounded-full transition-all"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Automatically synced LinkedIn updates */}
        <LinkedInUpdates />

        {/* Counter Strip Section */}
        <section className="bg-[#1b1b1c] text-[#fcf8f9] rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl overflow-hidden relative">
          {/* subtle mesh background */}
          <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient from-indigo-500/10 to-transparent pointer-events-none"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {QUICK_STATS.map((stat, idx) => (
              <div 
                key={idx} 
                className="p-4 border-l border-white/10 flex flex-col justify-between h-24"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-[#e6e6fa] leading-none">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">Availability</span>
            <h2 className="text-3xl font-extrabold text-[#1b1b1c]">Let's Connect</h2>
            <div className="w-12 h-1 bg-[#4d41df] rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Contact Details & Info */}
            <div className="glass-card p-8 rounded-card border border-primary-container flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-on-surface">Get in Touch</h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                  I am always open to discussing new AI/ML projects, internship opportunities, or joining technical study collaborations. Drop me a line!
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: <Mail className="w-5 h-5" />, title: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
                  { icon: <Phone className="w-5 h-5" />, title: "Phone", value: PERSONAL_INFO.phone },
                  { icon: <MapPin className="w-5 h-5" />, title: "Location", value: PERSONAL_INFO.location }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#e6e6fa] rounded-full flex items-center justify-center text-[#4d41df]">
                      {item.icon}
                    </div>
                    <div>
                      <span className="block text-[10px] text-outline uppercase font-semibold tracking-wider">{item.title}</span>
                      {item.href ? (
                        <a href={item.href} className="text-xs md:text-sm font-bold text-on-surface hover:text-[#4d41df] transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-xs md:text-sm font-bold text-on-surface">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick AI Call-to-action */}
              <div className="bg-[#e6e6fa] border border-[#dcd9da] p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white animate-pulse">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1b1b1c]">Chat with my AI Twin</h4>
                    <p className="text-[10px] text-[#46464c]">Answers recruiter questions instantly.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="bg-[#1b1b1c] text-white hover:bg-secondary px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider"
                >
                  Launch
                </button>
              </div>
            </div>

            {/* Submission Form */}
            <div className="glass-card p-8 rounded-card border border-primary-container flex flex-col justify-between">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <h3 className="text-xl font-bold text-on-surface">Leave a Message</h3>
                
                <div className="space-y-4">
                  <div className="relative group">
                    <label className="block text-[10px] uppercase font-bold text-outline tracking-wider mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Jane Doe" 
                      className="w-full bg-slate-50 border-0 border-b-2 border-primary-container focus:bg-white focus:border-[#4d41df] focus:ring-0 transition-all py-3 px-3.5 text-xs text-on-surface rounded-t-xl outline-none"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-[10px] uppercase font-bold text-outline tracking-wider mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="jane@example.com" 
                      className="w-full bg-slate-50 border-0 border-b-2 border-primary-container focus:bg-white focus:border-[#4d41df] focus:ring-0 transition-all py-3 px-3.5 text-xs text-on-surface rounded-t-xl outline-none"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-[10px] uppercase font-bold text-outline tracking-wider mb-1">Message</label>
                    <textarea 
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="How can I help you today?" 
                      rows={4}
                      className="w-full bg-slate-50 border-0 border-b-2 border-primary-container focus:bg-white focus:border-[#4d41df] focus:ring-0 transition-all py-3 px-3.5 text-xs text-on-surface rounded-t-xl outline-none resize-none"
                    ></textarea>
                  </div>
                </div>

                {formError && <div className="text-xs text-error font-semibold">{formError}</div>}
                {formSuccess && <div className="text-xs text-emerald-600 font-semibold">{formSuccess}</div>}

                <button 
                  type="submit" 
                  disabled={formLoading}
                  className="w-full bg-deep-charcoal hover:bg-secondary text-white py-4 px-6 rounded-xl font-bold text-xs uppercase tracking-wider transition-all active:scale-[0.98] shadow-md flex items-center justify-center gap-2"
                >
                  {formLoading ? "Sending Message..." : "Send Message"}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Contact messages live feed row */}
          <div className="pt-4">
            <ContactMessagesFeed refreshTrigger={refreshTrigger} />
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e6e6fa] py-12 text-[#46464c]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-extrabold text-lg text-[#1b1b1c] tracking-tight">
            Pavithra Devi K
          </div>
          <p className="text-xs font-medium">
            © {new Date().getFullYear()} Pavithra Devi K. All rights reserved.
          </p>
          
          <div className="flex gap-4">
            <a href="https://github.com/pavithradevik" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-slate-50 rounded-lg text-[#46464c] hover:text-[#4d41df] transition-colors" title="Links">
              <LinkIcon className="w-4 h-4" />
            </a>
            <a href="https://github.com/pavithradevik" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-slate-50 rounded-lg text-[#46464c] hover:text-[#4d41df] transition-colors" title="Terminal">
              <Terminal className="w-4 h-4" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="p-2 hover:bg-slate-50 rounded-lg text-[#46464c] hover:text-[#4d41df] transition-colors" title="Email">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="text-center mt-6 pt-6 border-t border-slate-50 text-[10px] font-bold text-outline uppercase tracking-widest">
          DESIGNED BY PAVITHRA DEVI K
        </div>
      </footer>

      {/* Project Case Study Modals */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* Resume Preview & PDF Export Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal onClose={() => setIsResumeOpen(false)} />
        )}
      </AnimatePresence>

      {/* Floating Gemini Chat Drawer / Expandable Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isChatOpen ? (
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              className="w-[320px] sm:w-[400px] h-[550px]"
            >
              <GeminiChatTwin onClose={() => setIsChatOpen(false)} />
            </motion.div>
          ) : (
            <motion.button 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsChatOpen(true)}
              className="w-14 h-14 bg-[#1b1b1c] hover:bg-secondary text-white rounded-full flex items-center justify-center shadow-2xl active:scale-95 transition-all relative group"
            >
              {/* Pulsing glow ring around AI Twin widget */}
              <span className="absolute inset-0 rounded-full bg-secondary/20 animate-ping [animation-duration:3s]"></span>
              <Sparkles className="w-6 h-6 text-white group-hover:rotate-12 duration-200" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
