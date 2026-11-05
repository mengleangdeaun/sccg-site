"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { solutionsData } from "@/app/solutions/data/solutionsData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSolutionsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setSolutionsOpen(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Reset menus on route change without cascading renders
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setSolutionsOpen(false);
    setIsOpen(false);
  }

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Solutions", href: "/solutions", hasDropdown: true },
    { name: "Gallery", href: "/gallery" },
    { name: "Careers", href: "/careers" },
  ];

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-white/10 transition-colors duration-300"
        onMouseLeave={handleMouseLeave}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Image
              src="/logo.png"
              alt="SCC Group Logo"
              width={120}
              height={120}
              sizes="96px"
              priority
              className="w-24 h-24 object-contain"
            />
          </Link>

          {/* =========================================================
              DESKTOP NAV
          ========================================================== */}
          <div className="hidden md:flex items-center gap-8 text-xs uppercase font-bold tracking-wide">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href)) ||
                (link.href === "/solutions" && pathname?.startsWith("/services"));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                  >
                    <Link
                      href={link.href}
                      className={`group relative inline-flex h-9 items-center gap-1.5 px-1 font-bold transition-colors rounded-none ${
                        isActive || solutionsOpen
                          ? "text-zinc-900 dark:text-white"
                          : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                      }`}
                    >
                      {link.name}
                      <svg
                        className={`w-3 h-3 transition-transform duration-200 ${
                          solutionsOpen ? "rotate-180 text-red-600" : "text-zinc-400"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>

                      {/* Red Floor Indicator */}
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 w-full bg-red-600 transition-transform duration-200 origin-left ${
                          isActive || solutionsOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group relative inline-flex h-9 items-center px-1 font-bold transition-colors rounded-none ${
                    isActive
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  {link.name}

                  {/* Red Floor Indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 w-full bg-red-600 transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="w-9 h-9 border-none bg-transparent flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all rounded-none cursor-pointer relative group ml-2"
            >
              <span className="absolute -bottom-8 right-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Toggle Theme
              </span>
              <svg className="w-4 h-4 hidden dark:block fill-current" viewBox="0 0 24 24"><path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 5.106a.75.75 0 001.06 1.06l1.59-1.591a.75.75 0 00-1.061-1.06l-1.59 1.591z" /></svg>
              <svg className="w-4 h-4 block dark:hidden fill-current" viewBox="0 0 24 24"><path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" /></svg>
            </button>
          </div>

          {/* Mobile Toggle Controls */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="w-8 h-8 border-none bg-transparent flex items-center justify-center text-zinc-700 dark:text-zinc-300 rounded-none"
            >
              <svg className="w-4 h-4 hidden dark:block fill-current" viewBox="0 0 24 24"><path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 5.106a.75.75 0 001.06 1.06l1.59-1.591a.75.75 0 00-1.061-1.06l-1.59 1.591z" /></svg>
              <svg className="w-4 h-4 block dark:hidden fill-current" viewBox="0 0 24 24"><path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" /></svg>
            </button>

            <button className="text-zinc-900 dark:text-white" aria-label="open-menu" onClick={toggleMenu}>
              <div className="w-6 h-0.5 bg-current mb-1"></div>
              <div className="w-6 h-0.5 bg-current mb-1"></div>
              <div className="w-6 h-0.5 bg-current"></div>
            </button>
          </div>
        </nav>

        {/* =========================================================
            SOLUTIONS MEGA-MENU DROPDOWN PANEL (FULL WIDTH, CENTERED)
        ========================================================== */}
        <div
          className={`absolute top-full left-0 right-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-white/10 shadow-2xl transition-all duration-200 ${
            solutionsOpen
              ? "opacity-100 translate-y-0 pointer-events-auto visible"
              : "opacity-0 -translate-y-2 pointer-events-none invisible"
          }`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Top Red Accent Line */}
          <div className="h-0.5 w-full bg-red-600" />

          {/* Centered Site-Wide Container */}
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {solutionsData.map((pillar) => (
                <div key={pillar.id} className="flex flex-col">
                  {/* Column Header */}
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-zinc-200 dark:border-white/10">
                    <span className="w-1.5 h-1.5 bg-red-600 inline-block" />
                    <Link
                      href={`/solutions#${pillar.anchor}`}
                      onClick={() => setSolutionsOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white hover:text-red-600 dark:hover:text-red-500 transition-colors"
                    >
                      {pillar.title}
                    </Link>
                  </div>

                  {/* Sub-items List */}
                  <div className="space-y-1">
                    {pillar.subItems.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/solutions#${sub.slug}`}
                        onClick={() => setSolutionsOpen(false)}
                        className="group flex flex-col p-3 rounded-none hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors"
                      >
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">
                          {sub.name}
                        </span>
                        {sub.tagline && (
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1 font-normal">
                            {sub.tagline}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Bar */}
            <div className="mt-8 pt-4 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-mono">
                Commercial Solutions Ecosystem
              </span>
              <Link
                href="/solutions"
                onClick={() => setSolutionsOpen(false)}
                className="font-bold text-red-600 dark:text-red-500 hover:underline uppercase tracking-wide flex items-center gap-1.5"
              >
                Explore All Solutions &rarr;
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-zinc-950/60 backdrop-blur-sm z-[60] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 max-w-sm bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 dark:border-white/10 z-[70] shadow-2xl flex flex-col p-6 overflow-y-auto transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="font-bold tracking-tight text-zinc-900 dark:text-white text-sm uppercase">
            SCC Group
          </span>
          <button className="text-3xl text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors" onClick={toggleMenu}>
            &times;
          </button>
        </div>

        <nav className="flex flex-col gap-4 text-xl tracking-tight">
          {navLinks.map((link, index) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname?.startsWith(link.href)) ||
              (link.href === "/solutions" && pathname?.startsWith("/services"));

            if (link.hasDropdown) {
              return (
                <div key={link.name} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      className={`flex items-center transition-colors ${
                        isActive
                          ? "text-red-600 dark:text-red-500 font-semibold pl-2 border-l-2 border-red-600"
                          : "text-zinc-900 hover:text-red-600 dark:text-white dark:hover:text-red-500 font-normal"
                      }`}
                      onClick={toggleMenu}
                    >
                      <span className="text-xs font-mono text-red-600 dark:text-red-500 mr-3 opacity-70">
                        0{index + 1}
                      </span>
                      {link.name}
                    </Link>

                    <button
                      onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                      className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                      aria-label="Toggle solutions sub-menu"
                    >
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileSolutionsOpen ? "rotate-180 text-red-600" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>

                  {/* Mobile Accordion */}
                  {mobileSolutionsOpen && (
                    <div className="mt-3 ml-7 pl-3 border-l border-zinc-200 dark:border-white/10 space-y-4 py-2">
                      {solutionsData.map((pillar) => (
                        <div key={pillar.id} className="space-y-1.5">
                          <Link
                            href={`/solutions#${pillar.anchor}`}
                            onClick={toggleMenu}
                            className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wide block hover:text-red-600 dark:hover:text-red-400"
                          >
                            {pillar.title}
                          </Link>

                          <div className="pl-4 space-y-1">
                            {pillar.subItems.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/solutions#${sub.slug}`}
                                onClick={toggleMenu}
                                className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 block py-0.5 capitalize"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Link
                        href="/solutions"
                        onClick={toggleMenu}
                        className="text-xs font-mono text-red-600 dark:text-red-400 uppercase tracking-widest block pt-2 font-bold"
                      >
                        All Solutions &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center transition-colors ${
                  isActive
                    ? "text-red-600 dark:text-red-500 font-semibold pl-2 border-l-2 border-red-600"
                    : "text-zinc-900 hover:text-red-600 dark:text-white dark:hover:text-red-500 font-normal"
                }`}
                onClick={toggleMenu}
              >
                <span className="text-xs font-mono text-red-600 dark:text-red-500 mr-3 opacity-70">
                  0{index + 1}
                </span>
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8 border-t border-zinc-200 dark:border-white/10">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            SCC Group Cambodia
          </p>
          <div className="mt-2 flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            All Rights Reserved
          </div>
        </div>
      </aside>
    </>
  );
}
