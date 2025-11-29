import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function DetailSection({
  title,
  body,
}: {
  title: string;
  body?: string | null;
}) {
  if (!body) return null;
  return (
    <section className="rounded-3xl border border-border bg-surface/80 p-6">
      <h3 className="text-lg font-semibold text-text-main">{title}</h3>
      <div className="prose prose-invert mt-3 max-w-none text-text-muted prose-p:leading-relaxed">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
      </div>
    </section>
  );
}

