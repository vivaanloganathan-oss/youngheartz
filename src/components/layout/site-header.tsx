"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, Search, X } from "lucide-react";
import { mainNav } from "@/lib/site";
import { cx } from "@/components/ui";
import { ThemeToggle } from "./theme-toggle";
import { SearchDialog } from "./search-dialog";
import { Logo } from "./logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Publish the sticky header's height (safe area + emergency strip + top bar, not the open mobile menu)
  // as --header-h, so anchored sections and sticky sub-navigation sit just below it.
  useEffect(() => {
    const header = headerRef.current;
    const bar = barRef.current;
    if (!header || !bar) return;
    const update = () => {
      const h = bar.getBoundingClientRect().bottom - header.getBoundingClientRect().top;
      document.documentElement.style.setProperty("--header-h", `${Math.round(h)}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-bg-elev pt-[env(safe-area-inset-top)] shadow-sm">
      <div className="bg-heart text-white">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 px-4 py-1.5 text-center text-xs font-bold sm:text-sm">
          <Phone aria-hidden className="size-3.5" />
          <span className="sm:hidden">Emergency? Call 911.</span>
          <span className="hidden sm:inline">
            Someone collapsed or not breathing normally? Call 911 (or your local emergency number) now.
          </span>
          <Link href="/warning-signs#emergency" className="underline underline-offset-2">
            Emergency steps
          </Link>
        </p>
      </div>
      <div className="border-b border-line bg-bg-elev text-fg">
        <div ref={barRef} className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 min-[360px]:gap-4 min-[360px]:px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="YoungHeartz — home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.filter((item) => item.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cx(
                      "whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold text-fg-muted hover:text-fg",
                      isActive(item.href) && "bg-brand/10 text-brand-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 min-[360px]:gap-2 xl:ml-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-muted hover:border-brand hover:text-fg"
              aria-label="Search YoungHeartz"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <Search aria-hidden className="size-4" />
            </button>
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg-muted hover:border-brand hover:text-fg xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Main"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line xl:hidden"
        >
          <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
            {[...mainNav, { href: "/by-the-numbers", label: "By the Numbers" }, { href: "/quiz", label: "Knowledge Challenge" }, { href: "/dashboard", label: "My Dashboard" }].map(
              (item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cx(
                      "block rounded-xl px-4 py-3 text-base font-semibold text-fg-muted hover:bg-bg-sunken hover:text-fg",
                      isActive(item.href) && "bg-brand/10 text-brand-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
