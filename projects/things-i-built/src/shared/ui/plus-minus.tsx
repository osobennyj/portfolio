export function PlusMinus({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-6.5 shrink-0">
      <path d={open ? "M3 12h18" : "M12 3v18M3 12h18"} stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}
