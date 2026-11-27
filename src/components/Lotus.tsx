export function LotusMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M32 10c6 8 8 17 0 30-8-13-6-22 0-30z" />
      <path d="M32 40c-3-9-10-15-19-17 0 10 8 17 19 17z" />
      <path d="M32 40c3-9 10-15 19-17 0 10-8 17-19 17z" />
      <path d="M32 40c-8-3-17-2-24 3 7 4 16 4 24-3zM32 40c8-3 17-2 24 3-7 4-16 4-24-3z" />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/images/brand/logo.jpg" alt="" className="h-11 w-11 rounded-full object-cover ring-1 ring-dusty-300" />
      <span className="leading-none">
        <span className="block font-display text-2xl font-bold text-cocoa">
          Poddo <span className="font-bangla text-lg font-semibold text-dusty-700">পদ্ম</span>
        </span>
        <span className="block font-script text-base text-terracotta-700">Art you can wear</span>
      </span>
    </span>
  )
}
