type BotanicalProps = {
  className?: string
}

export default function Botanical({ className }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 120 260"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M60 252V16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M60 206c-24-4-38-22-40-44 24 2 40 20 40 44Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 206c24-4 38-22 40-44-24 2-40 20-40 44Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 160c-20-4-32-19-34-38 20 2 34 17 34 38Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 160c20-4 32-19 34-38-20 2-34 17-34 38Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 114c-16-3-26-16-28-31 16 2 28 14 28 31Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 114c16-3 26-16 28-31-16 2-28 14-28 31Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 72c-12-2-20-12-21-24 12 1 21 11 21 24Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 72c12-2 20-12 21-24-12 1-21 11-21 24Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 32c-6-2-10-7-10-13 6 1 10 6 10 13Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}