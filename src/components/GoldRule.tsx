/** The flanking gold rules from the logo lockup, with an optional centred label. */
export function GoldRule({ label, className = "" }: { label?: string; className?: string }) {
  if (!label) {
    return <div aria-hidden className={`h-px w-full bg-gold-500/70 ${className}`} />;
  }
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <span aria-hidden className="h-px flex-1 bg-gold-500/70" />
      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.32em] text-navy-600">{label}</span>
      <span aria-hidden className="h-px flex-1 bg-gold-500/70" />
    </div>
  );
}
