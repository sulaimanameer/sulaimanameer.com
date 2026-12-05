"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/expeditions", label: "Expeditions" },
  { href: "/blog", label: "Blog" },
] as const;

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="-mx-2 flex items-center gap-x-1 sm:gap-x-2">
      {navItems.map(({ href, label }) => {
        const exact = pathname === href;
        const inSection = exact || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={exact ? "page" : inSection ? "true" : undefined}
              className="group relative inline-flex px-2 py-2 text-[0.9375rem] text-muted transition-colors hover:text-fg aria-[current]:text-fg"
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute inset-x-2 bottom-1 h-px origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-aria-[current]:scale-x-100"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
