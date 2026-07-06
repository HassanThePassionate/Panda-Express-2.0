"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbEntry[];
  className?: string;
  /** Use "hero" on primary/red gradient headers for readable light text */
  tone?: "default" | "hero";
}

export const Breadcrumbs = ({
  items,
  className,
  tone = "default",
}: BreadcrumbsProps) => {
  if (!items || items.length === 0) return null;

  const isHero = tone === "hero";

  return (
    <Breadcrumb
      className={cn("w-full", className)}
      aria-label="Breadcrumb navigation"
    >
      <BreadcrumbList
        className={cn(
          "calculator-font",
          isHero && "text-primary-foreground/85",
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <React.Fragment key={`${item.label}-${index}`}>
              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <BreadcrumbPage
                    className={cn(
                      "font-medium",
                      isHero ? "text-primary-foreground" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "transition-colors",
                        isHero
                          ? "text-primary-foreground/85 hover:text-primary-foreground"
                          : "text-muted-foreground hover:text-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && (
                <BreadcrumbSeparator>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4",
                      isHero ? "text-primary-foreground/60" : "text-muted-foreground",
                    )}
                    aria-hidden
                  />
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
