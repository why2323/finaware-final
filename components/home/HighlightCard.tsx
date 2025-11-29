import Link from "next/link";

export function HighlightCard({
  title,
  subtitle,
  href,
  badge,
}: {
  title: string;
  subtitle?: string;
  href: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group block w-full"
    >
      <div className="card-surface relative h-full flex flex-col justify-between overflow-hidden p-6 md:p-8">
        <div>
          {badge && (
            <div className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#00c853]" />
              <span className="ml-2 text-[10px] font-bold uppercase tracking-widest text-text-muted">
                {badge}
              </span>
            </div>
          )}
          <h3 className="mt-2 text-xl font-bold leading-tight text-text-main group-hover:text-gradient-accent md:text-2xl">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-3 text-sm leading-relaxed text-text-muted/80 line-clamp-3">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-6 flex items-center text-sm font-semibold text-accent">
          <span className="mr-2 transition-transform group-hover:translate-x-1">Read full update</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform group-hover:translate-x-1"
          >
            <path
              d="M13.5 4.5L21 12M21 12L13.5 19.5M21 12H3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
