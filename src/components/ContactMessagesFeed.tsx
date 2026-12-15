import React, { useEffect, useState } from "react";
import { RecruiterMessage } from "../types";
import { MessageSquare, Calendar, Mail, User, ShieldCheck } from "lucide-react";

interface FeedProps {
  refreshTrigger: number;
}

export default function ContactMessagesFeed({ refreshTrigger }: FeedProps) {
  const [messages, setMessages] = useState<RecruiterMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact/messages");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error("Failed to load contact logs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [refreshTrigger]);

  return (
    <div className="glass-card p-6 md:p-8 rounded-card border border-primary-container h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-primary-container pb-4 mb-4">
          <div>
            <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              Recruiter Inbox Feed
            </h3>
            <p className="text-xs text-on-surface-variant">
              Live server-side message logs. Submit the form to see your message instantly populate!
            </p>
          </div>
          <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
            Live Link
          </span>
        </div>

        <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
          {loading && messages.length === 0 ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse space-y-2 bg-slate-50 p-4 rounded-xl border border-primary-container">
                  <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : messages.length > 0 ? (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 bg-white hover:bg-slate-50/50 rounded-xl border border-primary-container shadow-sm transition-all hover:scale-[1.01]"
              >
                <div className="flex justify-between items-start mb-2 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary-container flex items-center justify-center text-secondary font-bold text-xs">
                      {msg.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-on-surface flex items-center gap-1.5">
                        {msg.name}
                      </h4>
                      <span className="text-[10px] text-outline flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {msg.email}
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] text-outline font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mt-1 whitespace-pre-line bg-slate-50/75 p-2.5 rounded-lg border border-slate-100">
                  {msg.message}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-xs text-on-surface-variant font-medium">
              No messages found. Send one using the contact form!
            </div>
          )}
        </div>
      </div>

      <div className="text-[10px] text-outline text-center border-t border-slate-100 pt-4 mt-4 font-mono">
        Express + Node InMemory Database Store active.
      </div>
    </div>
  );
}
