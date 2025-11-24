export type IconProps = {
  className?: string;
};

export function MenuIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-6 w-6"} fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-4 w-4"} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="6" />
      <path d="m15.5 15.5 3.5 3.5" strokeLinecap="round" />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m4 11 8-7 8 7v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z" />
    </svg>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19 5a4.5 4.5 0 0 0-6.5 0L12 5.5 11.5 5A4.5 4.5 0 0 0 5 11c0 3.5 7 8 7 8s7-4.5 7-8a4.5 4.5 0 0 0-1.3-3.2" />
    </svg>
  );
}

export function ChatIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 18v3l4-3h6.5A3.5 3.5 0 0 0 20 14.5v-6A3.5 3.5 0 0 0 16.5 5h-9A3.5 3.5 0 0 0 4 8.5v6A3.5 3.5 0 0 0 7.5 18z" />
    </svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
      <path d="M18 16v-4a6 6 0 1 0-12 0v4l-2 2h16z" strokeLinejoin="round" />
    </svg>
  );
}

export function UsersIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="3" y="4" width="18" height="16" rx="3" ry="3" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a17 17 0 0 0 0 18M12 3a17 17 0 0 1 0 18" />
    </svg>
  );
}

export function ChevronIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-4 w-4 text-gray-500"} fill="none" stroke="currentColor">
      <path d="m9 6 6 6-6 6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-4 w-4 text-[#fbc531]"} fill="currentColor">
      <path d="M12 2 9.8 9.2 3 12l6.8 2.8L12 22l2.2-7.2L21 12l-6.8-2.8z" />
    </svg>
  );
}

export function GhostIcon({ className }: IconProps = {}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={className ?? "h-12 w-12"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 10c-22 0-38 17.5-38 44v50c0 5 6 8 9.5 4.5l6-6c2-2 5.1-2 7.1 0l4.9 4.9c2 2 5.2 2 7.2 0l4.9-4.9c2-2 5.2-2 7.2 0l4.9 4.9c2 2 5.1 2 7.1 0l6-6C92 112 98 109 98 104V54C98 27.5 82 10 60 10Z"
        fill="#fff"
        stroke="#222"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="48" cy="58" rx="6.5" ry="9" fill="#111" />
      <ellipse cx="72" cy="58" rx="6.5" ry="9" fill="#111" />
      <circle cx="52" cy="56" r="2.3" fill="#fff" />
      <circle cx="76" cy="56" r="2.3" fill="#fff" />
      <path
        d="M52 80c2.3 3 6.4 5 11.9 5s9.6-2 11.9-5"
        stroke="#f5889c"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M40 64c1.5 3 4.3 5 7.5 5"
        stroke="#f5889c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M80 64c1.5 3 4.3 5 7.5 5"
        stroke="#f5889c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="114" rx="28" ry="6" fill="#111" opacity="0.18" />
    </svg>
  );
}

export function BackIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 6 8 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShareIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m4 12 5-3v2c4 0 6.5-1 9-3-1.5 4-3 8-9 8v2z" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m12 3 2.3 5.4 5.7.5-4.4 3.9 1.3 5.6L12 16l-4.9 2.4 1.3-5.6-4.4-3.9 5.7-.5z" />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-5 w-5"} fill="currentColor">
      <path d="M6 4.5 19 12 6 19.5z" />
    </svg>
  );
}

export function AppleIcon({ className }: IconProps = {}) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "h-5 w-5"} fill="currentColor">
      <path d="M16.5 2c-.9.1-1.9.6-2.5 1.3-.6.7-1.1 1.7-1 2.7 1 0 2.1-.6 2.8-1.4.6-.7 1.1-1.7 1-2.7-.1 0-.2 0-.3.1zM19 8.1c-1-1.3-2.4-1.4-3-1.4-1.3-.1-2.5.8-3.1.8-.7 0-1.6-.8-2.7-.8-1.4 0-2.8.8-3.5 2-1.5 2.4-.4 6 1.1 8 .7.9 1.5 1.9 2.6 1.9 1 0 1.3-.6 2.6-.6 1.3 0 1.6.6 2.7.5 1.1 0 1.8-.9 2.5-1.8.8-1.1 1.1-2.1 1.2-2.2-.1 0-2.2-.9-2.3-3.6-.1-2.2 1.8-3.2 1.9-3.3z" />
    </svg>
  );
}
