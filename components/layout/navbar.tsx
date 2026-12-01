"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  href: string;
  routeMatch: string;
  hasDropdown?: boolean;
}

const navLinks: NavItem[] = [
  { id: "home", label: "Home", href: "/", routeMatch: "/" },
  { id: "about", label: "About", href: "/about", routeMatch: "/about" },
  {
    id: "work",
    label: "Selected Works",
    href: "/work",
    routeMatch: "/work",
    hasDropdown: true,
  },
  {
    id: "expertise",
    label: "Expertise",
    href: "/#expertise",
    routeMatch: "/#expertise",
  },
  {
    id: "journey",
    label: "Journey",
    href: "/#journey",
    routeMatch: "/#journey",
  },
  { id: "contact", label: "Contact", href: "/contact", routeMatch: "/contact" },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const pathname = usePathname();
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("home");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect scroll past Hero (on "/" uses Hero height; on subpages triggers after short scroll)
  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold =
        pathname === "/" ? Math.min(window.innerHeight * 0.72, 620) : 40;
      setIsPastHero(window.scrollY > heroThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  // Track active section on homepage so active indicator follows page scroll
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionMap: { id: string; navId: string }[] = [
      { id: "about", navId: "about" },
      { id: "selected-works", navId: "work" },
      { id: "works", navId: "work" },
      { id: "expertise", navId: "expertise" },
      { id: "journey", navId: "journey" },
      { id: "contact", navId: "contact" },
    ];

    const handleSectionScroll = () => {
      if (window.scrollY < window.innerHeight * 0.45) {
        setActiveSectionId("home");
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let current = "home";

      for (const entry of sectionMap) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = entry.navId;
        }
      }

      setActiveSectionId(current);
    };

    handleSectionScroll();
    window.addEventListener("scroll", handleSectionScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleSectionScroll);
  }, [pathname]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!isWorksOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsWorksOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsWorksOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isWorksOpen]);

  // Lock body scroll & close mobile overlay on Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Clean up hover close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const getActiveNavId = (): string => {
    if (pathname === "/") return activeSectionId;
    if (pathname.startsWith("/about")) return "about";
    if (pathname.startsWith("/work")) return "work";
    if (pathname.startsWith("/contact")) return "contact";
    return "home";
  };

  const activeNavId = getActiveNavId();

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsWorksOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsWorksOpen(false);
    }, 120);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 sm:pt-5 pointer-events-none"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-14 max-w-[1060px] items-center justify-between gap-3 rounded-full border pl-3 pr-2 transition-all duration-300 ease-out sm:pl-4 sm:pr-2.5",
            isPastHero || isMenuOpen
              ? "border-white/15 bg-bg-primary/85 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)]"
              : "border-white/10 bg-bg-primary/30 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          )}
        >
          {/* Brand Identity + Subtle Vertical Divider */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              onClick={() => {
                setIsMenuOpen(false);
                setIsWorksOpen(false);
              }}
              className="group flex items-center gap-2.5 rounded-full focus-visible:outline-accent"
              aria-label="Khawarizmi Aditya Pratama Putra — Home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-bg-secondary/90 font-mono text-[11px] font-semibold tracking-wider text-accent transition-colors duration-200 group-hover:border-accent">
                KA
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.02em] text-text-primary">
                Khawarizmi
              </span>
            </Link>
            <span
              className="hidden h-4 w-px bg-white/15 lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Floating Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((item) => {
              const active = activeNavId === item.id;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <div className="relative flex items-center rounded-full">
                      {active && (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="pointer-events-none absolute inset-0 rounded-full border border-accent/25 bg-accent/10"
                          aria-hidden="true"
                        />
                      )}
                      <Link
                        href={item.href}
                        onClick={() => setIsWorksOpen(false)}
                        className={cn(
                          "relative z-10 inline-flex items-center gap-1 rounded-full pl-3.5 pr-1.5 py-1.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200",
                          active
                            ? "text-accent"
                            : "text-text-secondary hover:text-text-primary"
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsWorksOpen((prev) => !prev)}
                        aria-expanded={isWorksOpen}
                        aria-haspopup="menu"
                        aria-label="Toggle Selected Works menu"
                        className={cn(
                          "relative z-10 mr-1.5 inline-flex h-6 w-5 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer",
                          active || isWorksOpen
                            ? "text-accent"
                            : "text-text-secondary hover:text-text-primary"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isWorksOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Scale + Opacity Dropdown (270ms, no bounce) */}
                    <AnimatePresence>
                      {isWorksOpen && (
                        <motion.div
                          role="menu"
                          aria-label="Selected Works quick navigation"
                          initial={{ opacity: 0, scale: 0.96, y: -6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96, y: -6 }}
                          transition={{ duration: 0.27, ease: EASE_OUT }}
                          style={{ transformOrigin: "top left" }}
                          className="absolute left-0 top-full mt-3.5 w-72 rounded-2xl border border-white/12 bg-bg-primary/94 p-2 backdrop-blur-xl shadow-[0_20px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]"
                        >
                          <Link
                            role="menuitem"
                            href="/work"
                            onClick={() => setIsWorksOpen(false)}
                            className="flex items-center justify-between rounded-xl border-b border-white/8 px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors duration-200 hover:bg-white/[0.05]"
                          >
                            <span>All Works &amp; 3D Spiral</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <div className="mt-1 space-y-0.5">
                            {projects.map((project, idx) => (
                              <Link
                                key={project.slug}
                                role="menuitem"
                                href={`/work/${project.slug}`}
                                onClick={() => setIsWorksOpen(false)}
                                className="group flex items-center justify-between rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-white/[0.06]"
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-display text-xs font-semibold uppercase tracking-wide text-text-primary transition-colors duration-200 group-hover:text-accent">
                                    {project.title}
                                  </p>
                                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                                    0{idx + 1} · {project.category}
                                  </p>
                                </div>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 text-text-secondary transition-colors duration-200 group-hover:text-accent"
                                  aria-hidden="true"
                                />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200",
                    active
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-accent/25 bg-accent/10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Pill CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold tracking-[0.02em] text-accent-ink transition-colors duration-200 hover:bg-[#e4ff7a]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-overlay"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-bg-secondary/90 text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent lg:hidden cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Fullscreen Mobile Navigation Overlay with Staggered Menu Items */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg-primary/96 px-6 pt-28 pb-10 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              aria-label="Mobile navigation links"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.055,
                    delayChildren: 0.06,
                  },
                },
              }}
              className="mx-auto flex w-full max-w-xl flex-col"
            >
              {navLinks.map((item, idx) => {
                const active = activeNavId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.28, ease: EASE_OUT },
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-border-subtle/80 py-4 transition-colors duration-200",
                        active ? "text-accent" : "text-text-primary hover:text-accent"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-text-secondary">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-2xl font-semibold uppercase tracking-tight sm:text-3xl">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28, delay: 0.22, ease: EASE_OUT }}
              className="mx-auto flex w-full max-w-xl flex-col gap-4 border-t border-border-subtle pt-6"
            >
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent bg-accent px-5 py-3 text-xs font-semibold tracking-[0.04em] text-accent-ink transition-colors duration-200 hover:bg-[#e4ff7a]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                Khawarizmi Aditya Pratama Putra · Web &amp; Mobile Developer
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
