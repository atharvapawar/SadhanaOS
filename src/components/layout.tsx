import { ReactNode, useEffect, useState, useRef } from "react";
import { Link, useLocation } from "wouter";
import { ProgressTracker } from "@/components/progress-tracker";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { BackToTop } from "@/components/back-to-top";
import { RiverCompass } from "@/components/river-compass";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import { ROUTES, ROUTE_GROUPS, isRouteActive } from "@/lib/routes";

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={ref}
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 group ${
        active ? "text-primary" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
      <span
        className="absolute -bottom-1 left-0 h-[1px] bg-primary transition-all duration-300"
        style={{ width: active ? "100%" : "0%", opacity: active ? 0.8 : 0, boxShadow: active ? "0 0 8px rgba(204,168,78,0.6)" : "none" }}
      />
      <span
        className="absolute -bottom-1 left-0 h-[1px] bg-primary/50 w-0 group-hover:w-full transition-all duration-300"
        style={{ display: active ? "none" : "block" }}
      />
    </Link>
  );
}

const FOOTER_ROOMS = {
  "Core Spine": [
    { label: "Home", href: ROUTES.home },
    { label: "Knowledge Roadmap", href: ROUTES.roadmap },
    { label: "Command Temple", href: ROUTES.commandTemple },
    { label: "Daily Sadhana", href: ROUTES.dailySadhana },
    { label: "Glossary", href: ROUTES.glossary },
  ],
  "Inner Science": [
    { label: "Inner Science Map", href: ROUTES.innerScience },
    { label: "Human Architecture", href: ROUTES.humanArchitecture },
    { label: "Prana Vidya", href: ROUTES.pranaVidya },
    { label: "Knowledge Wings", href: ROUTES.knowledgeWings },
    { label: "River View", href: ROUTES.riverView },
    { label: "Relationship Graph", href: ROUTES.relationshipGraph },
  ],
  "Engines & Maps": [
    { label: "Diagnostic Engine", href: ROUTES.diagnosticEngine },
    { label: "Prescription Engine", href: ROUTES.prescriptionEngine },
    { label: "Evolution Engine", href: ROUTES.evolutionEngine },
    { label: "Inner Ladder", href: ROUTES.innerLadder },
    { label: "Constitution & Rhythm", href: ROUTES.constitution },
    { label: "Adhikara Readiness", href: ROUTES.adhikaraReadiness },
  ],
  "Deep Waters": [
    { label: "Kundalini Process", href: ROUTES.kundaliniProcess },
    { label: "Sahaja Stabilization", href: ROUTES.sahajaStabilization },
    { label: "Spiritual Experiences", href: ROUTES.spiritualExperiences },
    { label: "Consciousness States", href: ROUTES.consciousnessStates },
    { label: "Death & Liberation", href: ROUTES.deathLiberation },
    { label: "Sacred Practice", href: ROUTES.sacredPractice },
  ],
  "Refinement Chambers": [
    { label: "Karma Map", href: ROUTES.karmaMap },
    { label: "Guru Discernment", href: ROUTES.guruDiscernment },
    { label: "Tantra Clarity", href: ROUTES.tantraClarity },
    { label: "Antaraya Obstacles", href: ROUTES.antarayaObstacles },
    { label: "Do Not Do", href: ROUTES.doNotDo },
    { label: "Expanded Siddhis", href: ROUTES.expandedSiddhiCatalogue },
  ],
};

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => { setScrolled(v > 24); });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  type NavItem = { href: string; label: string; activeWhen?: readonly string[] };

  const navItems: NavItem[] = [
    { href: ROUTES.home, label: "Home", activeWhen: [ROUTES.home] },
    { href: ROUTES.roadmap, label: "Knowledge Roadmap", activeWhen: ROUTE_GROUPS.roadmap },
    { href: ROUTES.commandTemple, label: "Command Temple", activeWhen: ROUTE_GROUPS.commandTemple },
    { href: ROUTES.glossary, label: "Glossary", activeWhen: [ROUTES.glossary, ROUTES.explore] },
  ];

  const isActive = (item: NavItem) =>
    item.activeWhen ? isRouteActive(location, item.activeWhen) : location === item.href;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-background"
      >
        Skip to main content
      </a>

      {/* ── HEADER ───────────────────────────────────────────────── */}
      <motion.header
        className="sticky top-0 z-50 w-full border-b transition-colors duration-400"
        animate={{
          borderColor: scrolled ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
          backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "rgba(10,10,10,0.70)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{ backdropFilter: "blur(20px)" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(204,168,78,0.30) 35%, rgba(204,168,78,0.50) 50%, rgba(204,168,78,0.30) 65%, transparent 100%)",
            opacity: scrolled ? 1 : 0,
            transition: "opacity 400ms ease",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4 min-w-0">
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl text-primary tracking-wide flex items-center gap-2 min-w-0 shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="inline-flex items-center gap-2 group-hover:text-primary/90 transition-colors duration-200">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-200/30 bg-stone-950/80 text-[0.95rem] leading-none text-amber-200 shadow-[0_0_0_1px_rgba(204,168,78,0.08)]"
              >
                ॐ
              </span>
              <span>Sadhana OS</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 lg:gap-8 min-w-0">
            {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} active={isActive(item)} />
            ))}
          </nav>


          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[6px] group safe-tap-target shrink-0"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={`block w-6 h-[1.5px] bg-primary/80 transition-all duration-300 origin-center ${mobileOpen ? "translate-y-[7.5px] rotate-45" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-primary/80 transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-6 h-[1.5px] bg-primary/80 transition-all duration-300 origin-center ${mobileOpen ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.header>

      {/* ── MOBILE MENU ──────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              id="mobile-navigation"
              key="mobile-nav"
              initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-20 left-0 right-0 z-50 border-b border-white/8 px-4 sm:px-6 py-6 md:hidden max-h-[calc(100vh-5rem)] overflow-y-auto"
              style={{ background: "rgba(8,8,8,0.97)", backdropFilter: "blur(24px)" }}
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={location === item.href ? "page" : undefined}
                      className={`flex items-center gap-3 py-4 border-b border-white/[0.05] text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                        isActive(item) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive(item) && (
                        <span className="w-1 h-1 rounded-full bg-primary shrink-0" style={{ boxShadow: "0 0 6px rgba(204,168,78,0.8)" }} />
                      )}
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-4 pb-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground/40 mb-3">All Rooms</p>
                  <div className="grid grid-cols-2 gap-1">
                    {Object.values(FOOTER_ROOMS).flat().map((room) => (
                      <Link
                        key={room.href}
                        href={room.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-xs text-muted-foreground/50 hover:text-primary/80 transition-colors py-1.5"
                      >
                        {room.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="pt-4 pb-2">
                  <p className="font-serif italic text-xs text-muted-foreground/35 text-center tracking-wider">
                    The river does not announce that it became the ocean.
                  </p>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN ─────────────────────────────────────────────────── */}
      <main id="main-content" className="flex-1 min-w-0" tabIndex={-1}>
        {children}
      </main>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.04] bg-[#060606] text-muted-foreground mt-24 relative overflow-hidden">
        <div className="absolute inset-0 sacred-grid opacity-[0.18] pointer-events-none" />

        {/* Knowledge Architecture Grid */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl pt-16 pb-10">
          <div className="mb-10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary/50 mb-1">Knowledge Architecture</p>
            <div className="h-[1px] w-16 bg-gradient-to-r from-primary/30 to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {Object.entries(FOOTER_ROOMS).map(([category, rooms]) => (
              <div key={category}>
                <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground/40 mb-4">{category}</p>
                <ul className="flex flex-col gap-2.5">
                  {rooms.map((room) => (
                    <li key={room.href}>
                      <Link
                        href={room.href}
                        className={`text-xs transition-colors duration-200 leading-snug ${
                          location === room.href
                            ? "text-primary/80"
                            : "text-muted-foreground/55 hover:text-foreground/80"
                        }`}
                      >
                        {room.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* River compass + safety */}
        <div className="relative z-10 border-t border-white/[0.04] px-4 sm:px-6 py-10">
          <RiverCompass compact />
          <SafetyScopeNotice variant="compact" id="global-safety-scope" />
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 border-t border-white/[0.03] px-4 sm:px-6 py-8">
          <div className="mx-auto max-w-6xl flex flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/25" />
              <span className="w-1 h-1 rounded-full bg-primary/40" />
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/25" />
            </div>
            <p className="font-serif italic tracking-wider text-foreground/50 text-sm text-center">
              The river does not announce that it became the ocean.
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] opacity-35">
              Sadhana OS · Sacred Content Edition · Safety-Gated Yogic Science
            </p>
          </div>
        </div>
      </footer>

      <BackToTop />
      <ProgressTracker />
    </div>
  );
}
