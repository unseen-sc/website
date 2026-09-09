export function GhostMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 40V20a12 12 0 0 1 24 0v20l-4.5-4-4.5 4-3-4-3 4-4.5-4Z" />
      <circle cx="19.5" cy="20" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="28.5" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
