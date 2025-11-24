import type { CommunityHighlight, FeedPost, Question } from "@/data/mockData"
import { Avatar, Badge, Stat } from "./shared"
import {
  BellIcon,
  GhostIcon,
  HeartIcon,
  ShareIcon,
  SparkIcon,
  StarIcon,
} from "./icons"

export function QuestionCard({ question }: { question: Question }) {
  return (
    <div className="glow-panel rounded-[32px] border border-white/5 bg-[#0b0b0f] p-5 shadow-lg shadow-black/60">
      <div className="flex items-start justify-between text-sm text-gray-400">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-500">
            {question.label}
          </p>
          <h3 className="mt-2 max-w-3xl text-xl font-semibold leading-7 text-white">
            {question.title}
          </h3>
        </div>
        <div className="text-xs text-gray-400">{question.date}</div>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-5 text-sm text-gray-300">
          <Stat
            icon={<HeartIcon className="h-5 w-5" />}
            value={question.likes}
          />
          <Stat
            icon={<BellIcon className="h-5 w-5" />}
            value={question.comments}
          />
          <Stat
            icon={<ShareIcon className="h-5 w-5" />}
            value={question.shares}
          />
        </div>
        <button className="text-sm font-semibold text-[#4fdcd8] transition hover:text-[#7ef0ff]">
          Comment
        </button>
      </div>
    </div>
  )
}

export function CommunityCard({
  highlight,
}: {
  highlight: CommunityHighlight
}) {
  return (
    <div className="glow-panel rounded-[32px] border border-white/5 bg-gradient-to-r from-[#0c0f16] via-[#0b0b10] to-[#0e141c] p-6 shadow-lg shadow-black/60">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">
            {highlight.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm text-gray-300">
            {highlight.description}
          </p>
        </div>
        <button className="rounded-full bg-[#4fdcd8] px-5 py-2 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(79,220,216,0.35)] transition hover:translate-y-[-1px]">
          {highlight.cta}
        </button>
      </div>
    </div>
  )
}

export function FeedCard({ post }: { post: FeedPost }) {
  return (
    <div className="glow-panel rounded-[32px] border border-white/5 bg-[#0b0b0f] p-5 shadow-lg shadow-black/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <Avatar name={post.name} />
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <p className="text-base font-semibold text-white">{post.name}</p>
              <SparkIcon />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-gray-300">
              <Badge label={post.personality} />
              <Badge label={post.sign} />
              <Badge label={post.duoTag} />
              <span className="ml-1 text-gray-400">{post.award}</span>
            </div>
            <p className="text-[15px] font-semibold text-gray-100">
              {post.content}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-xs text-gray-500">{post.daysAgo}d</span>
      </div>

      {post.media ? (
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/5 bg-black/30 shadow-inner shadow-black/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.media.url}
            alt={post.media.alt}
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between text-sm text-gray-300">
        <div className="flex items-center gap-5">
          <Stat icon={<HeartIcon className="h-5 w-5" />} value={post.likes} />
          <Stat icon={<BellIcon className="h-5 w-5" />} value={post.comments} />
          <Stat icon={<ShareIcon className="h-5 w-5" />} value={post.shares} />
          <Stat icon={<StarIcon className="h-5 w-5" />} value={post.saved} />
        </div>
        <button className="text-sm font-semibold text-gray-300 transition hover:text-white">
          Reply
        </button>
      </div>
    </div>
  )
}

export function PromoBanner({
  visible,
  bounds,
}: {
  visible: boolean
  bounds: { left: number; width: number }
}) {
  const hasBounds = bounds.width > 0
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${hasBounds ? "" : "left-0 right-0"}`}
      style={
        hasBounds
          ? {
              left: bounds.left,
              width: bounds.width,
            }
          : undefined
      }
    >
      <div className="glow-panel pointer-events-auto w-[95%] max-w-3xl overflow-hidden rounded-[32px] border border-white/5 bg-black/90 px-5 py-4 text-white shadow-lg shadow-black/70 lg:px-7 lg:py-4">
        <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-nowrap">
          <div className="flex items-center gap-4 lg:gap-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 lg:h-14 lg:w-14">
              <GhostIcon className="h-10 w-10" />
            </div>
            <div>
              <div className="text-base font-semibold lg:text-lg">
                Meet New People
              </div>
              <div className="text-[11px] uppercase tracking-wide text-gray-300 lg:text-xs">
                50,000,000+ downloads
              </div>
            </div>
          </div>
          <button className="rounded-full bg-[#4fdcd8] px-5 py-2.5 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(79,220,216,0.35)] transition hover:translate-y-[-1px] lg:px-6">
            JOIN NOW
          </button>
        </div>
      </div>
    </div>
  )
}
