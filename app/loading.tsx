export default function Loading() {
  return (
    <div
      className="flex min-h-svh w-full items-center justify-center bg-[var(--bg-void)] px-6"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-12 w-12">
          <span className="absolute inset-0 rounded-full border border-[rgba(37,99,235,0.2)]" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--accent-primary)] border-r-[var(--accent-secondary)]" />
        </div>
        <p className="font-mono text-xs tracking-[0.22em] text-[var(--text-muted)] uppercase">
          Loading portfolio
        </p>
      </div>
    </div>
  );
}
