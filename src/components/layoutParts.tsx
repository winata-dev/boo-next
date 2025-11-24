import type { CommunityHighlight, FeedPost, Question, Universe } from "@/data/mockData";
import { useEffect, useRef, useState } from "react";
import { CommunityCard, FeedCard, PromoBanner, QuestionCard } from "./cards";
import { Stat, StoreBadge } from "./shared";
import {
  BackIcon,
  BellIcon,
  ChatIcon,
  CheckIcon,
  ChevronIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  MenuIcon,
  SearchIcon,
  SparkIcon,
  ShareIcon,
  UsersIcon,
} from "./icons";

export const navItems = [
  { label: "Home", icon: HomeIcon, active: true },
  { label: "Match", icon: HeartIcon },
  { label: "Messages", icon: ChatIcon },
  { label: "Profile", icon: BellIcon },
  { label: "Personality Database", icon: UsersIcon },
  { label: "Personality Tests", icon: CheckIcon },
  { label: "Resources", icon: GlobeIcon },
];

export function TopBar({ onMenuToggle }: { onMenuToggle: () => void }) {
  return (
    <header className="flex w-full max-w-[1400px] items-center gap-3 rounded-full border border-white/5 bg-[#0b0b0f]/95 px-4 py-3 shadow-lg shadow-black/60 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          aria-label="Toggle navigation"
          onClick={onMenuToggle}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/5"
        >
          <MenuIcon />
        </button>
        <div className="flex items-center gap-2 text-2xl font-black tracking-tight text-white">
          <span>BOO</span>
        </div>
      </div>
      <div className="flex flex-1 items-center gap-3 rounded-full border border-white/5 bg-[#0f1118] px-4 py-2 shadow-inner shadow-black/50">
        <SearchIcon />
        <input
          className="w-full bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
          placeholder="Search"
        />
      </div>
      <button className="hidden rounded-full bg-[#4fdcd8] px-5 py-2 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(79,220,216,0.35)] transition hover:translate-y-[-1px] hover:shadow-[0_10px_45px_rgba(79,220,216,0.5)] sm:inline-flex">
        SIGN IN
      </button>
    </header>
  );
}

export function SideNav({ className }: { className?: string }) {
  return (
    <aside
      className={`glow-panel lg:sticky lg:top-28 lg:self-start flex h-[86vh] w-72 flex-col justify-between rounded-[28px] border border-white/5 bg-[#0b0b0f] px-5 py-6 ${className ?? ""}`}
    >
      <div className="space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
              item.active
                ? "bg-white/[0.04] text-white shadow-[0_15px_40px_rgba(0,0,0,0.35),0_0_25px_rgba(79,220,216,0.3)] ring-1 ring-[#4fdcd8]/30"
                : "text-gray-300 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <item.icon className={`h-5 w-5 ${item.active ? "text-[#4fdcd8]" : "text-gray-400"}`} />
            <span className="whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4 text-sm text-gray-300">
        <div className="flex gap-3">
          <StoreBadge label="Play" />
          <StoreBadge label="Apple" />
        </div>
        <button className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white transition hover:border-white/20">
          <span className="flex items-center gap-2">
            <GlobeIcon className="h-4 w-4 text-[#4fdcd8]" />
            English
          </span>
          <ChevronIcon />
        </button>
        <div className="space-y-2 text-xs leading-relaxed text-gray-400">
          <div className="flex items-center gap-2 text-white">
            <SparkIcon />
            We stand for love. <span className="text-[#4fdcd8]">❤</span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-gray-500">
            <span>Terms</span>
            <span>Privacy</span>
            <span>FAQ</span>
            <span>Safety Tips</span>
          </div>
          <p className="text-[11px] text-gray-500">© 2025 Boo Enterprises, Inc.</p>
        </div>
      </div>
    </aside>
  );
}

export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-60 transition ${
        open ? "pointer-events-auto" : "pointer-events-none"
      } lg:hidden`}
    >
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#0a0a0d] px-5 py-6 pb-10 shadow-2xl shadow-black/80 transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-2xl font-black text-white">
            <span>BOO</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-300"
          >
            ✕
          </button>
        </div>
        <button className="mb-5 w-full rounded-full bg-[#4fdcd8] px-5 py-3 text-base font-semibold text-black shadow-[0_10px_40px_rgba(79,220,216,0.35)]">
          SIGN IN
        </button>
        <div className="space-y-2">
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-base ${
                item.active ? "text-[#4fdcd8]" : "text-white"
              }`}
            >
              <item.icon className={`h-5 w-5 ${item.active ? "text-[#4fdcd8]" : "text-gray-200"}`} />
              <span className="whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 space-y-3 text-sm text-gray-300">
          <div className="flex gap-3">
            <StoreBadge label="Play" />
            <StoreBadge label="Apple" />
          </div>
          <button className="flex w-fit items-center gap-2 rounded-full bg-white/[0.05] px-4 py-2 text-sm text-white">
            <GlobeIcon className="h-4 w-4 text-[#4fdcd8]" />
            English
          </button>
          <div className="flex items-center gap-2 text-gray-400">
            <SparkIcon />
            We stand for love. <span className="text-[#4fdcd8]">❤</span>
          </div>
          <div className="flex flex-wrap gap-3 text-[12px] text-gray-500">
            <span>Terms</span>
            <span>Privacy</span>
            <span>FAQ</span>
            <span>Safety Tips</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UniverseRail({ universes }: { universes: Universe[] }) {
  return (
    <div className="glow-panel w-full rounded-[28px] border border-white/5 bg-[#0b0b0f] px-5 py-6 lg:w-72 max-h-none lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold lg:text-lg">Universes</h2>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-[#4fdcd8]">
          #
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {universes.map((item) => (
          <div
            key={item.tag}
            className="flex items-center gap-3 whitespace-nowrap lg:justify-between lg:whitespace-normal"
          >
            <span className="pill rounded-full px-3 py-2 text-sm text-gray-100">{item.tag}</span>
            <span className="hidden text-xs text-gray-400 lg:inline">{item.souls}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RelatedColumn({ related }: { related: Question[] }) {
  return (
    <aside className="glow-panel w-full rounded-[28px] border border-white/5 bg-[#0b0b0f] px-5 py-5 lg:w-80 max-h-none lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Related Posts</h3>
        <span className="pill rounded-full px-3 py-1 text-xs uppercase tracking-wide text-gray-400">QOTD</span>
      </div>
      <div className="space-y-4">
        {related.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl border border-white/5 bg-white/[0.02] p-4 shadow-lg shadow-black/50"
          >
            <div className="mb-1 text-xs uppercase tracking-wide text-gray-400">{item.label}</div>
            <p className="text-sm leading-relaxed text-white">{item.title}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
              <span>{item.date}</span>
            </div>
            <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
              <Stat icon={<HeartIcon className="h-4 w-4" />} value={item.likes} />
              <Stat icon={<BellIcon className="h-4 w-4" />} value={item.comments} />
              <Stat icon={<ShareIcon className="h-4 w-4" />} value={item.shares} />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export function MainColumn({
  featured,
  posts,
  sortMode,
  onSortChange,
  highlight,
}: {
  featured: Question;
  posts: FeedPost[];
  sortMode: "best" | "new";
  onSortChange: (mode: "best" | "new") => void;
  highlight: CommunityHighlight;
}) {
  const [showPromo, setShowPromo] = useState(false);
  const [promoBounds, setPromoBounds] = useState({ left: 0, width: 0 });
  const mainRef = useRef<HTMLDivElement>(null);

  const handleScroll: React.UIEventHandler<HTMLDivElement> = (event) => {
    const target = event.currentTarget;
    setShowPromo(target.scrollTop > 40);
  };

  useEffect(() => {
    const handleWindowScroll = () => {
      if (window.innerWidth < 1024) {
        setShowPromo(window.scrollY > 200);
      }
    };

    const measure = () => {
      const rect = mainRef.current?.getBoundingClientRect();
      if (rect) {
        setPromoBounds({ left: rect.left, width: rect.width });
      }
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    handleWindowScroll();

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && mainRef.current) {
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(mainRef.current);
    }

    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", handleWindowScroll);
      resizeObserver?.disconnect();
    };
  }, [posts]);

  return (
    <main
      className="flex-1 space-y-5 max-h-none lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto pr-1"
      onScroll={handleScroll}
      ref={mainRef}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <BackIcon className="h-9 w-9 rounded-full bg-white/[0.04] p-2 text-gray-300 shadow-inner shadow-black/40" />
          <span className="pill rounded-full px-4 py-2 text-sm text-[#4fdcd8] shadow-lg shadow-black/40">
            #questions
          </span>
        </div>
        <QuestionCard question={featured} />
        <CommunityCard highlight={highlight} />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onSortChange("best")}
          className={`pill rounded-full px-4 py-2 text-sm transition ${
            sortMode === "best" ? "text-[#4fdcd8] ring-1 ring-[#4fdcd8]/40" : "text-gray-400"
          }`}
        >
          best
        </button>
        <button
          onClick={() => onSortChange("new")}
          className={`pill rounded-full px-4 py-2 text-sm transition ${
            sortMode === "new" ? "text-[#4fdcd8] ring-1 ring-[#4fdcd8]/40" : "text-gray-400"
          }`}
        >
          new
        </button>
      </div>

      <PromoBanner visible={showPromo} bounds={promoBounds} />

      <div className="space-y-4">
        {posts.map((post) => (
          <FeedCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
