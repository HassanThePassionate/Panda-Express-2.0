"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type NavLinkCompatProps = Omit<
  React.ComponentPropsWithoutRef<typeof Link>,
  "className"
> & {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  to: string;
};

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, to, href, ...props }, ref) => {
    const pathname = usePathname();
    const dest = href ?? to;
    const isActive =
      dest === "/"
        ? pathname === "/"
        : pathname === dest || pathname.startsWith(`${dest}/`);

    return (
      <Link
        ref={ref}
        href={dest}
        className={cn(className, isActive && activeClassName, pendingClassName)}
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
