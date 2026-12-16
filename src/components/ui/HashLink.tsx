"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type HashLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
  };

/**
 * Ensures same-page hash links (e.g. /#about, /#enquire) always scroll
 * smoothly to the target section, even when the URL already has that hash.
 */
export function HashLink({
  href,
  onClick,
  children,
  ...props
}: HashLinkProps) {
  const pathname = usePathname();
  const hrefStr = typeof href === "string" ? href : href.pathname || "";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/" && (hrefStr.startsWith("/#") || hrefStr.startsWith("#"))) {
      const targetId = hrefStr.replace(/^\/?#/, "");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${targetId}`);
      }
    }
    onClick?.(e);
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
