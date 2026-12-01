"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface SidebarNavItem {
  href: string;
  label: string;
  exact?: boolean;
}

export default function SidebarNav({
  items,
  ariaLabel,
}: {
  items: SidebarNavItem[];
  ariaLabel: string;
}) {
  const pathname = usePathname();

  const isActive = (item: SidebarNavItem) => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  return (
    <nav aria-label={ariaLabel} className="flex flex-col gap-1 text-sm">
      {items.map((item) => {
        const active = isActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded px-3 py-2 ${
              active
                ? "bg-zinc-900 font-medium text-white"
                : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

