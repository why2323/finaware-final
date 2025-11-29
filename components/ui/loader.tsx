export function Loader({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-text-muted">
      <div className="flex gap-1">
        <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:-0.2s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-accent" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:0.2s]" />
      </div>
      {label && <p className="text-sm uppercase tracking-wide">{label}</p>}
    </div>
  );
}

