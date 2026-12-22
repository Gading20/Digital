"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
};

export default function NavLink({ href, label }: NavLinkProps) {
  const rawPath = usePathname() || "/";
  const path = rawPath.replace(/^\/Digital(?=\/|$)/, "") || "/";
  const active = path === href || path.startsWith(`${href}/`);

  return (
    <Link href={href} aria-current={active ? "page" : undefined}>
      {label}
    </Link>
  );
}
