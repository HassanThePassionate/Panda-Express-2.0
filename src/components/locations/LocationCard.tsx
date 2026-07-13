import Link from "next/link";
import { MapPin, Clock3, ChevronRight } from "lucide-react";

interface LocationCardProps {
  title: string;
  subtitle?: string;
  description?: string;
  href: string;
  count?: number;
  badgeLabel?: string;
  accent?: boolean;
}

export function LocationCard({
  title,
  subtitle,
  description,
  href,
  count,
  badgeLabel,
  accent = false,
}: LocationCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(15,23,42,0.12)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
        </div>
        {typeof count === "number" ? (
          <span
            className={`inline-flex min-w-12 items-center justify-center rounded-full px-3 py-1 text-sm font-semibold ${
              accent ? "bg-[#C8102E] text-white" : "bg-[#C8102E]/10 text-[#C8102E]"
            }`}
          >
            {count}
          </span>
        ) : null}
      </div>

      {description ? <p className="mt-4 text-sm leading-6 text-slate-600">{description}</p> : null}

      <div className="mt-6 flex items-center justify-between text-sm font-medium text-[#C8102E]">
        <span className="inline-flex items-center gap-2">
          {badgeLabel ? (
            <>
              <MapPin className="h-4 w-4" /> {badgeLabel}
            </>
          ) : (
            <>
              <Clock3 className="h-4 w-4" /> View details
            </>
          )}
        </span>
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
