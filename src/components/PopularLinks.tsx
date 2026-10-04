import Link from "next/link";
import type { InternalLink } from "@/lib/seo/internalLinks";

type Props = { title?: string; links: readonly InternalLink[] };

export function PopularLinks({ title = "Popular guides", links }: Props) {
  return (
    <nav aria-label={title} className="mt-8 border-t pt-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {links.map(({ href, label }) => (
          <li key={`${href}-${label}`}>
            <Link href={href} className="underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
