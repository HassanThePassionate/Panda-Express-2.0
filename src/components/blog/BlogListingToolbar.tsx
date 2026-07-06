"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  BLOG_CATEGORY_OPTIONS,
  normalizeBlogCategoryParam,
  type BlogCategoryParam,
} from "@/lib/blog/blogListingUtils";

function buildQuery(next: { q?: string; category?: BlogCategoryParam }) {
  const params = new URLSearchParams();
  const q = (next.q ?? "").trim();
  const cat = next.category ?? "all";
  if (q) params.set("q", q);
  if (cat && cat !== "all") params.set("category", cat);
  const s = params.toString();
  return s ? `?${s}` : "";
}

type BlogListingToolbarProps = {
  basePath?: string;
};

export function BlogListingToolbar({ basePath = "/blog" }: BlogListingToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const initialQ = searchParams.get("q") ?? "";

  const [qInput, setQInput] = useState(initialQ);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setQInput(searchParams.get("q") ?? "");
  }, [searchParams]);

  const pushUrl = useCallback(
    (q: string, category: BlogCategoryParam) => {
      const query = buildQuery({ q, category });
      startTransition(() => {
        router.replace(`${basePath}${query}`, { scroll: false });
      });
    },
    [basePath, router]
  );

  const onSearchChange = (value: string) => {
    setQInput(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const cat = normalizeBlogCategoryParam(params.get("category"));
      pushUrl(value, cat);
    }, 350);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const activeCategory = useMemo(
    () => normalizeBlogCategoryParam(searchParams.get("category")),
    [searchParams]
  );

  return (
    <div className="mb-10 space-y-6">
      <div className="relative max-w-xl mx-auto md:mx-0">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Search guides and articles…"
          value={qInput}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 calculator-font h-11"
          aria-busy={isPending}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {BLOG_CATEGORY_OPTIONS.map(({ id, label }) => {
          const isActive = activeCategory === id;
          return (
            <Button
              key={id}
              type="button"
              variant={isActive ? "default" : "outline"}
              size="sm"
              className="calculator-font rounded-full"
              onClick={() => {
                const q = searchParams.get("q") ?? "";
                pushUrl(q, id);
              }}
            >
              {label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
