"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { strings } from "@/lib/strings";

const links = [
  { href: "/kalkulator", label: strings.navCalculator },
  { href: "/panduan-mpasi", label: strings.navRecipes },
  { href: "/daftar-pustaka", label: strings.navReferences },
];

/** Logo and main menu on every page; the logo sits slightly crooked. */
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-2 px-[clamp(14px,4vw,40px)] py-2.5">
      <Link
        href="/"
        className="group flex items-center gap-2.5 text-[1.1rem] font-extrabold"
      >
        <Image
          src="/visuals/logo-butta-bulaeng.png"
          alt=""
          width={52}
          height={52}
          priority
          className="object-contain -rotate-8 transition-transform duration-250 group-hover:scale-106 group-hover:rotate-4"
        />
        <span className="grid leading-tight">
          {strings.appName}
          <small className="text-[0.78rem] font-bold text-muted-foreground">
            {strings.byLine}
          </small>
        </span>
      </Link>

      {/* Phone: the menu gets its own row; the smallest screens use two even columns */}
      <nav
        aria-label="Menu utama"
        className="ml-auto flex gap-1 max-[560px]:ml-0 max-[560px]:w-full max-[560px]:justify-between max-[560px]:gap-0.5 max-[420px]:grid max-[420px]:grid-cols-2"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? "page" : undefined}
            className="inline-flex min-h-11 items-center justify-center rounded-full px-3.5 font-bold hover:bg-sand-2 aria-[current=page]:bg-gold max-[560px]:px-2.5 max-[560px]:text-[0.95rem] max-[420px]:last:col-span-2"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
