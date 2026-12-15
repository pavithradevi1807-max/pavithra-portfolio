import { useEffect, useState } from "react";
import { Linkedin, CalendarDays, ExternalLink, Sparkles } from "lucide-react";

type LinkedInPost = {
  id: string;
  title: string;
  summary: string;
  url: string;
  publishedAt: string | null;
  category: string;
  tags: string[];
};

type FeedData = {
  updatedAt: string | null;
  posts: LinkedInPost[];
};

function formatDate(value: string | null) {
  if (!value) return "Recently shared";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently shared";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function LinkedInUpdates() {
  const [feed, setFeed] = useState<FeedData>({ updatedAt: null, posts: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/linkedin-posts.json", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("LinkedIn feed is not available");
        return response.json();
      })
      .then((data: FeedData) => {
        if (active) setFeed(data);
      })
      .catch(() => {
        if (active) setFeed({ updatedAt: null, posts: [] });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <section id="linkedin-updates" className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 border-b border-[#e6e6fa] pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#4d41df] font-bold">From my LinkedIn</span>
          <h2 className="text-3xl font-extrabold text-[#1b1b1c] mt-1">Latest Updates</h2>
          <p className="text-[#46464c] text-sm mt-1">A live collection of my recent learning, projects and milestones.</p>
        </div>
        <a
          href="https://www.linkedin.com/in/pavithra-devi-k-186318370/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#4d41df] hover:underline text-sm font-bold"
        >
          <Linkedin className="w-4 h-4" /> View LinkedIn Profile <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {loading ? (
        <div className="glass-card rounded-2xl p-8 text-center text-sm text-[#46464c]">Loading latest updates…</div>
      ) : feed.posts.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center space-y-3">
          <Sparkles className="w-7 h-7 mx-auto text-[#4d41df]" />
          <h3 className="font-bold text-[#1b1b1c]">New updates are on the way</h3>
          <p className="text-sm text-[#46464c] max-w-lg mx-auto">
            My latest LinkedIn posts will appear here automatically once the feed connection is enabled.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {feed.posts.map((post) => (
            <article key={post.id} className="glass-card rounded-2xl p-6 md:p-7 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="bg-[#e6e6fa] text-[#4d41df] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-[#777781] font-semibold">
                  <CalendarDays className="w-3.5 h-3.5" /> {formatDate(post.publishedAt)}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#1b1b1c]">{post.title}</h3>
                <p className="text-sm text-[#46464c] leading-relaxed">{post.summary}</p>
              </div>
              {post.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold text-[#4d41df] bg-white border border-[#e6e6fa] px-2.5 py-1 rounded-lg">{tag}</span>
                  ))}
                </div>
              )}
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-3 border-t border-[#e6e6fa] inline-flex items-center gap-2 text-xs font-bold text-[#4d41df] hover:underline"
              >
                Read original post <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      )}
      {feed.updatedAt && (
        <p className="text-center text-[10px] text-[#777781]">Feed last checked: {formatDate(feed.updatedAt)}</p>
      )}
    </section>
  );
}
