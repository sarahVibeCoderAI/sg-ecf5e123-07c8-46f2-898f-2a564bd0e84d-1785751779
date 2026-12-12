/** The thin, even plus from the C + C badge, drawn so its weight stays fine at any size. */
export function Plus({ className = "", strokeWidth = 1.2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square">
      <path d="M12 2v20M2 12h20" />
    </svg>
  );
}
