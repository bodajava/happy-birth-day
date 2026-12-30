import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import {
  Check,
  Copy,
  Heart,
  Link2,
  MessageSquarePlus,
  PenLine,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { LiquidGlass } from "@/components/liquid-glass";
import {
  FEATURED_LETTER,
  INITIAL_FRIEND_MESSAGES,
  type FriendCategory,
  type FriendMessage,
  type InkTheme,
} from "@/data/messages";
import { launchRisoConfetti } from "@/lib/confetti";
import { playHeart, playStamp } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface FriendsWallSectionProps {
  isDark: boolean;
  composerOpen: boolean;
  onComposerOpenChange: (open: boolean) => void;
}

const STORAGE_KEY = "monika_18_friend_wishes_v2";
const LIKES_KEY = "monika_18_friend_likes_v2";
const CATEGORIES: ("All" | FriendCategory)[] = ["All", "Bestie", "Squad", "Day One", "VIP"];

function encodeWishesToHash(wishes: FriendMessage[]): string {
  try {
    const json = JSON.stringify(wishes);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeWishesFromHash(): FriendMessage[] {
  try {
    const hash = window.location.hash;
    const match = hash.match(/wishes=([A-Za-z0-9\-_]+)/);
    if (!match) return [];
    const base64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(base64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (m) => m && typeof m.author === "string" && typeof m.message === "string"
      );
    }
    return [];
  } catch {
    return [];
  }
}

function loadInitialMessages(): FriendMessage[] {
  const fromUrl = typeof window !== "undefined" ? decodeWishesFromHash() : [];
  let fromStorage: FriendMessage[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) fromStorage = parsed;
    }
  } catch {
    // ignore
  }

  const map = new Map<string, FriendMessage>();
  [...fromUrl, ...fromStorage].forEach((m) => {
    map.set(m.id, { ...m, isCustom: true });
  });
  INITIAL_FRIEND_MESSAGES.forEach((m) => {
    if (!map.has(m.id)) map.set(m.id, m);
  });
  return Array.from(map.values());
}

export function FriendsWallSection({
  isDark,
  composerOpen,
  onComposerOpenChange,
}: FriendsWallSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sigSvgRef = useRef<SVGSVGElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<FriendMessage[]>(loadInitialMessages);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(LIKES_KEY) || "{}");
    } catch {
      return {};
    }
  });
  const [activeFilter, setActiveFilter] = useState<"All" | FriendCategory>("All");

  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState<FriendCategory>("Bestie");
  const [ink, setInk] = useState<InkTheme>("pink");
  const [text, setText] = useState("");
  const [formError, setFormError] = useState("");
  const [justPostedId, setJustPostedId] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<"idle" | "link" | "json">("idle");

  useEffect(() => {
    const customOnly = messages.filter((m) => m.isCustom);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore
    }
  }, [likedIds]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".letter-para", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-letter-card",
          start: "top 82%",
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: ".signature-trigger",
        start: "top 90%",
        once: true,
        onEnter: () => {
          const svgEl = sigSvgRef.current;
          if (!svgEl) return;
          const paths = svgEl.querySelectorAll("path");
          const drawables = svg.createDrawable(paths);
          animate(drawables, {
            draw: ["0 0", "0 1"],
            duration: 1500,
            delay: stagger(160),
            ease: "inOutSine",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!justPostedId) return;
    const el = document.querySelector(`[data-wish-id="${justPostedId}"]`);
    if (el) {
      animate(el, {
        scale: [0.88, 1],
        opacity: [0, 1],
        translateY: [-14, 0],
        duration: 560,
        ease: "outBack",
      });
    }
    const t = window.setTimeout(() => setJustPostedId(null), 1600);
    return () => window.clearTimeout(t);
  }, [justPostedId]);

  const filteredMessages = useMemo(() => {
    if (activeFilter === "All") return messages;
    return messages.filter((m) => m.category === activeFilter);
  }, [messages, activeFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanText = text.trim();
    if (!cleanAuthor || !cleanText) {
      setFormError("Please enter your name and your birthday message for Monika.");
      return;
    }

    const now = new Date();
    const dateStamp = `${String(now.getDate()).padStart(2, "0")}.${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;

    const newMsg: FriendMessage = {
      id: `custom-${Date.now()}`,
      author: cleanAuthor,
      role: role.trim() || "Friend",
      category,
      ink,
      message: cleanText,
      date: dateStamp,
      likes: 1,
      isCustom: true,
    };

    setMessages((prev) => [newMsg, ...prev]);
    setActiveFilter("All");
    setJustPostedId(newMsg.id);
    setAuthor("");
    setRole("");
    setText("");
    setFormError("");
    onComposerOpenChange(false);
    playStamp();
    launchRisoConfetti({ count: 65, originX: 0.5, originY: 0.45 });
  };

  const handleToggleLike = (id: string, btnEl: HTMLButtonElement | null) => {
    const already = !!likedIds[id];
    setLikedIds((prev) => ({ ...prev, [id]: !already }));
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: Math.max(0, m.likes + (already ? -1 : 1)) } : m))
    );
    if (btnEl && !already) {
      playHeart();
      animate(btnEl, {
        scale: [1, 1.32, 1],
        duration: 380,
        ease: "outBack",
      });
    }
  };

  const handleDeleteCustom = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const handleCopyShareLink = async () => {
    const customOnly = messages.filter((m) => m.isCustom);
    const encoded = encodeWishesToHash(customOnly);
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = encoded ? `${base}#wishes=${encoded}` : base;
    try {
      await navigator.clipboard.writeText(url);
      setShareFeedback("link");
      window.setTimeout(() => setShareFeedback("idle"), 2500);
    } catch {
      window.prompt("Copy this link with your new wishes:", url);
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(messages, null, 2));
      setShareFeedback("json");
      window.setTimeout(() => setShareFeedback("idle"), 2500);
    } catch {
      // ignore
    }
  };

  const getInkAccent = (theme: InkTheme) => {
    if (theme === "pink") return "var(--accent)";
    if (theme === "plum") return isDark ? "#d87aff" : "#9c1f6e";
    return "var(--primary)";
  };

  return (
    <section id="wishes" ref={sectionRef} className="riso-section riso-container relative z-10">
      <div className="folio-rule">
        <span className="badge badge-solid">FOLIO 04</span>
        <span className="type-label text-muted-foreground">
          THE LETTER &amp; FRIENDS&apos; WISHES WALL
        </span>
        <span className="ml-auto type-mono text-xs text-muted-foreground hidden sm:inline">
          {messages.length} NOTES PRINTED
        </span>
      </div>

      {/* PART A: Lishi's Personal Featured Letter */}
      <article className="featured-letter-card riso-glass-panel p-6 sm:p-9 mb-10 relative overflow-hidden">
        <div
          className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3.5 border-b-2"
          style={{ borderColor: "var(--primary)" }}
        >
          <span className="badge badge-soft" data-tone="pink">
            <Sparkles className="w-3 h-3" /> {FEATURED_LETTER.folio}
          </span>
          <span className="type-mono text-xs text-muted-foreground">31 DECEMBER · TURNING 18</span>
        </div>

        <div className="max-w-[62ch] mx-auto space-y-4">
          <h2 className="type-h2" style={{ color: "var(--primary)" }}>
            {FEATURED_LETTER.greeting}
          </h2>

          {FEATURED_LETTER.paragraphs.map((para, idx) => (
            <p key={idx} className="letter-para type-body leading-[1.72]">
              {para}
            </p>
          ))}

          <div
            className="signature-trigger pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-dashed"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="type-h3 leading-snug" style={{ color: "var(--primary)" }}>
              {FEATURED_LETTER.closing}
            </p>

            <svg
              ref={sigSvgRef}
              viewBox="0 0 210 64"
              className="w-40 h-12 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 44 C22 14, 38 14, 34 40 C31 54, 48 26, 62 34 C72 40, 62 52, 78 44 C92 36, 98 16, 108 38 C114 50, 128 24, 142 36 C152 44, 166 22, 186 28"
                stroke="var(--primary)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 54 C68 50, 128 48, 194 46"
                stroke="var(--accent)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M192 14 L195 21 L202 23 L195 26 L192 33 L189 26 L182 23 L189 21 Z"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
            </svg>
          </div>
        </div>
      </article>

      {/* PART B: Friends' Wishes Wall Header & Controls */}
      <div className="mb-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <span className="badge badge-solid mb-2.5" data-tone="pink">
              FRIENDS&apos; BIRTHDAY WALL
            </span>
            <h2 className="type-h1 mb-2">Leave Monika a Little Birthday Message</h2>
            <p className="type-body text-muted-foreground max-w-[58ch]">
              Got something to tell her? Leave a little birthday wish, a sweet message or just
              something that&apos;ll make her smile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiquidGlass
              as="button"
              variant="regular"
              tone={isDark ? "dark" : "light"}
              radius="capsule"
              bezel={14}
              interactive
              tint="#d61f7a"
              onClick={() => onComposerOpenChange(!composerOpen)}
              className="lg-cta-pill cursor-pointer border-0"
            >
              <span className="inline-flex items-center gap-2 font-code text-xs sm:text-sm font-medium uppercase tracking-widest">
                {composerOpen ? <X className="w-4 h-4" /> : <MessageSquarePlus className="w-4 h-4" />}
                {composerOpen ? "Close Composer" : "Leave a Birthday Message"}
              </span>
            </LiquidGlass>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="btn btn-outline !text-xs"
              title="Copy a shareable link with new wishes"
            >
              {shareFeedback === "link" ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Link Copied!
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" /> Share Wall Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyJson}
              className="btn btn-outline !text-xs"
              title="Copy messages JSON"
            >
              {shareFeedback === "json" ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied JSON
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Export
                </>
              )}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="tabs" role="tablist" aria-label="Filter friends wishes">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              className="tab"
            >
              {cat}
              {cat === "All" ? ` (${messages.length})` : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Expandable Risograph × Liquid Glass Wish Composer */}
      {composerOpen && (
        <div ref={composerRef} className="mb-8">
          <form onSubmit={handleSubmit} className="riso-glass-panel p-6 sm:p-8 space-y-5">
            <div
              className="flex items-center justify-between gap-4 pb-3 border-b border-dashed"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex items-center gap-2.5">
                <PenLine className="w-5 h-5" style={{ color: "var(--primary)" }} />
                <h3 className="type-h3">Leave Monika a Little Birthday Message</h3>
              </div>
              <span className="type-mono text-xs text-muted-foreground">EN / IT SUPPORTED 🇮🇹</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="wish-author" className="type-label block">
                  Your Name *
                </label>
                <input
                  id="wish-author"
                  type="text"
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Giulia / Sofia"
                  className="input"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wish-role" className="type-label block">
                  Your Relationship / Tag
                </label>
                <input
                  id="wish-role"
                  type="text"
                  maxLength={40}
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Bestie / Friends / Migliore amica"
                  className="input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="type-label block">Badge</span>
                <div className="flex flex-wrap gap-2">
                  {(["Bestie", "Squad", "Day One", "VIP"] as FriendCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className="px-4 py-2 font-code text-xs uppercase tracking-wider border-2 cursor-pointer transition-all"
                      style={{
                        borderColor: "var(--primary)",
                        background: category === cat ? "var(--primary)" : "transparent",
                        color:
                          category === cat ? "var(--primary-foreground)" : "var(--foreground)",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="type-label block">Pink Stamp Ink</span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "pink", label: "Hot Pink", dot: "#ff5ca8" },
                      { id: "berry", label: "Berry Ink", dot: "#d61f7a" },
                      { id: "plum", label: "Deep Plum", dot: "#9c1f6e" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setInk(opt.id)}
                      className="px-4 py-2 font-code text-xs uppercase tracking-wider border-2 cursor-pointer inline-flex items-center gap-2 transition-all"
                      style={{
                        borderColor: "var(--primary)",
                        background: ink === opt.id ? "var(--secondary)" : "transparent",
                        color: "var(--foreground)",
                      }}
                    >
                      <span
                        className="w-3 h-3 rounded-full inline-block border border-black/15"
                        style={{ background: opt.dot }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="wish-text" className="type-label">
                  Your Message for Monika *
                </label>
                <span className="type-mono text-[11px] text-muted-foreground">
                  {text.length} / 2500
                </span>
              </div>
              <textarea
                id="wish-text"
                rows={4}
                maxLength={2500}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a sweet message, inside joke, or birthday wish (English or Italiano)..."
                className="input !h-auto py-3 resize-y"
              />
            </div>

            {formError && (
              <p className="type-mono text-xs" style={{ color: "var(--destructive)" }}>
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="type-mono text-xs text-muted-foreground">
                Use &ldquo;Share Wall Link&rdquo; to share any new messages you add!
              </span>
              <button type="submit" data-sound="custom" className="btn btn-primary">
                <Send className="w-4 h-4" />
                Stamp onto Monika&apos;s Wall
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Friends' Wishes Grid — Real Friends' Messages Permanently Visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filteredMessages.map((msg) => {
          const liked = !!likedIds[msg.id];
          const accentColor = getInkAccent(msg.ink);
          const isWideLetter = msg.isLongLetter || msg.message.length > 500;
          return (
            <article
              key={msg.id}
              data-wish-id={msg.id}
              className={`riso-glass-panel riso-glass-interactive p-6 flex flex-col justify-between gap-5 ${
                isWideLetter ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-[2px] border-2 flex items-center justify-center font-heading font-extrabold text-lg shrink-0 text-white"
                    style={{
                      borderColor: "var(--primary)",
                      background: accentColor,
                    }}
                  >
                    {msg.author.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="type-h3 leading-tight">{msg.author}</h3>
                    <div className="type-mono text-xs text-muted-foreground">{msg.role}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="badge badge-soft" data-tone="pink">
                    {msg.category}
                  </span>
                  {msg.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustom(msg.id)}
                      aria-label={`Remove ${msg.author}'s note`}
                      title="Remove note"
                      className="p-1.5 opacity-60 hover:opacity-100 cursor-pointer"
                      style={{ color: "var(--destructive)" }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <p
                className={`type-body leading-relaxed flex-1 whitespace-pre-line ${
                  isWideLetter ? "max-w-[70ch]" : ""
                }`}
              >
                {msg.isLongLetter ? msg.message : <>&ldquo;{msg.message}&rdquo;</>}
              </p>

              <div
                className="pt-3.5 border-t border-dashed flex items-center justify-between gap-2"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="type-mono text-xs text-muted-foreground">
                  SENT WITH LOVE · {msg.date}
                </span>

                <button
                  type="button"
                  data-sound="custom"
                  onClick={(e) => handleToggleLike(msg.id, e.currentTarget)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border font-code text-xs cursor-pointer transition-colors"
                  style={{
                    borderColor: liked ? "var(--primary)" : "var(--border)",
                    background: liked ? "var(--secondary)" : "transparent",
                    color: "var(--foreground)",
                  }}
                >
                  <Heart
                    className="w-3.5 h-3.5"
                    fill={liked ? "var(--primary)" : "none"}
                    style={{ color: liked ? "var(--primary)" : "currentColor" }}
                  />
                  <span className="tabular-nums">{msg.likes}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
