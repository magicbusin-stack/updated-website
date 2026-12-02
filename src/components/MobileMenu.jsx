import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight, Award, BadgeCheck, BookMarked, BookOpen, Brain, Briefcase, BriefcaseBusiness, Building2,
  CalendarDays, ChartColumn, ChevronDown, ChevronRight, CircleHelp, FileText, GraduationCap, Handshake, Heart, HeartHandshake,
  IdCard, Images, Info, Landmark, Laptop, Library, Lightbulb, LogIn, Mail, MessagesSquare, Mic, Network, Newspaper,
  PenLine, Plus, Rocket,Route, School, ScrollText, ShieldCheck, Sparkles, Sprout, Trophy, Users, Wrench, X, Zap,
} from "lucide-react";

/* The phone and tablet menu (below 1024px). Two levels:
   1. five large section cards;
   2. tap one and its pages slide in from the right. The round header button turns into a back arrow there (or swipe right).
   The header above (logo, Donate, button) stays put, and "Contact Us" / "Partner" stay pinned at the bottom.
   Touch effects: a soft yellow ripple where your finger lands, and the row presses in slightly.
   The links come from NAVIGATION_ITEMS in NavbarNew.jsx, so the menu is edited in one place only. */

const MotionLink = motion.create(Link);
const EASE = [0.2, 0, 0, 1];

const SECTION_LOOK = {
  about: { icon: Info, tile: "bg-brand-blue/15 text-[#0B6E8A]", sub: "Our story & team" },
  programmes: { icon: GraduationCap, tile: "bg-brand-red/10 text-brand-red", sub: "Youth & livelihoods" },
  partners: { icon: Handshake, tile: "bg-brand-green/20 text-[#4D6B00]", sub: "Who we work with" },
  resources: { icon: BookOpen, tile: "bg-brand-yellow/30 text-[#7A5B00]", sub: "Reports & media" },
  life: { icon: Users, tile: "bg-brand-magenta/10 text-brand-magenta", sub: "Careers & culture" },
};

const LINK_ICONS = {
  "/about-us": Info, "/our-approach": Route, "/who-we-are": Users, "/our-team": IdCard, "/board-of-directors": Landmark,
  "/adolescent-programme": GraduationCap, "/school-to-work": Briefcase,"/sports-for-development": Trophy, "/community-engagement": MessagesSquare,
  "/academic-intervention": BookOpen, "/future-readiness": Rocket, "/government-partnership-programme": Landmark,
  "/government-partnerships": Handshake, "/learning-development": Brain, "/youth-for-change-fellowship-programme": Award,
  "/youth-skilling-programme": Wrench, "/connect-with-work": BriefcaseBusiness, "/digital-skilling": Laptop,
  "/entrepreneurship-development-programme": Lightbulb, "/livelihood-programme": Sprout, "/futurex": Zap,
  "/corporate-partners": Building2, "/foundation-partners": Library, "/government-partners": Landmark,
  "/knowledge-partners": Lightbulb, "/employment-partners": BriefcaseBusiness, "/partner": Network,
  "/impact-reports": ChartColumn, "/gender-journey-report": BookMarked, "/annual-reports": FileText, "/flfpr-report": FileText,
  "/events": CalendarDays, "/podcasts": Mic, "/gallery": Images, "/blogs": PenLine, "/news": Newspaper,
  "/privacy-policy": ShieldCheck, "/terms-and-conditions": ScrollText, "/refund-policy": ScrollText, "/posh-policy": ShieldCheck,
  "/child-protection-policy": ShieldCheck, "/isms-policy": ShieldCheck, "/faq": CircleHelp,
  "/work-with-us": Briefcase, "/certifications": BadgeCheck, "/our-culture": Heart, "/mb-academy": School, "/darwinbox": LogIn,
  "/employee-volunteering": HeartHandshake,
};

const allLinks = (item) =>
  item.groups
    ? item.groups.flatMap((g) => [...(g.path ? [{ path: g.path }] : []), ...g.items])
    : item.items;

/* A link or button that answers a finger: ripple from the touch point + a slight press. */
function Touchable({ to, className = "", children, ...rest }) {
  const [ripples, setRipples] = useState([]);
  const press = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    setRipples((list) => [...list.slice(-2), { id: e.timeStamp, size, x: e.clientX - r.left - size / 2, y: e.clientY - r.top - size / 2 }]);
  };
  const Comp = to ? MotionLink : motion.button;
  return (
    <Comp
      {...(to ? { to } : { type: "button" })}
      onPointerDown={press}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={`relative overflow-hidden select-none outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-brand-red ${className}`}
      {...rest}
    >
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-brand-yellow/45"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          initial={{ scale: 0, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onAnimationComplete={() => setRipples((list) => list.filter((x) => x.id !== r.id))}
        />
      ))}
      {children}
    </Comp>
  );
}

function PageRow({ link, current, onClose, index }) {
  const Icon = LINK_ICONS[link.path] || Sparkles;
  const here = current === link.path;
  return (
    <motion.li initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + Math.min(index, 10) * 0.03, duration: 0.25, ease: EASE }}>
      <Touchable
        to={link.path}
        onClick={onClose}
        aria-current={here ? "page" : undefined}
        className={`flex min-h-14 items-center gap-3 rounded-2xl px-3 py-2.5 active:bg-slate-100 ${here ? "bg-brand-red/[0.07]" : ""}`}
      >
        {here && <span aria-hidden="true" className="absolute inset-y-3 left-0 w-1 rounded-full bg-brand-red" />}
        <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${here ? "bg-brand-red text-white" : "bg-slate-100 text-slate-600"}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className={`relative min-w-0 flex-1 text-[17px] leading-snug ${here ? "font-bold text-brand-red" : "font-medium text-slate-800"}`}>{link.label}</span>
        <ChevronRight className="relative h-5 w-5 shrink-0 text-slate-400" />
      </Touchable>
    </motion.li>
  );
}

/* A programme with pages under it: closed until tapped. The little stack of icons and the
   down arrow show there is more inside, without printing a number. */
function ProgrammeGroup({ group, current, onClose }) {
  const [open, setOpen] = useState(false);
  const here = group.path === current || group.items.some((l) => l.path === current);
  const id = `mobile-group-${group.title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className={`mb-3 overflow-hidden rounded-2xl border shadow-sm ${here || open ? "border-brand-yellow" : "border-slate-200"}`}>
      <Touchable
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center gap-3 bg-slate-900 px-4 py-3.5 text-left text-white"
      >
        <span className="relative min-w-0 flex-1">
          <span className="block text-[17px] font-bold leading-snug">{group.title}</span>
          <span className="mt-2 flex items-center gap-2.5">
            {/* the icons pop in one by one, then hop in a wave while the card is closed */}
            <span aria-hidden="true" className="flex -space-x-2">
              {[...group.items.slice(0, 4), null].map((l, i) => {
                const more = l === null; // the last bubble is the yellow "+"
                const Icon = more ? Plus : LINK_ICONS[l.path] || Sparkles;
                return (
                  <motion.span
                    key={more ? "more" : l.label}
                    className="flex"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 480, damping: 14, delay: 0.3 + i * 0.08 }}
                  >
                    <motion.span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-900 ${more ? "bg-brand-yellow text-slate-900" : "bg-slate-700 text-brand-yellow"}`}
                      animate={open ? { y: 0, scale: 1, rotate: 0 } : { y: [0, -6, 0], scale: [1, 1.25, 1], rotate: more ? [0, 90, 90] : [0, -12, 0] }}
                      transition={open ? { duration: 0.2 } : { duration: 0.55, ease: "easeInOut", delay: 0.9 + i * 0.13, repeat: Infinity, repeatDelay: 1.5 }}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={more ? 3 : 2} />
                    </motion.span>
                  </motion.span>
                );
              })}
            </span>
            <span className="text-sm font-medium leading-tight text-slate-300">{open ? "Tap to close" : "Tap to see all"}</span>
          </span>
        </span>
        <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${open ? "bg-brand-yellow text-slate-900" : "bg-white/10 text-brand-yellow"}`}>
          <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </span>
      </Touchable>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="overflow-hidden bg-white"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <ul className="space-y-0.5 p-1.5">
              {[{ label: `${group.title} overview`, path: group.path }, ...group.items].map((link, i) => (
                <PageRow key={link.label} link={link} current={current} onClose={onClose} index={i} />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MobileMenu({ items, onClose, sectionKey, onSection: setSectionKey }) {
  const { pathname } = useLocation();
  const section = items.find((i) => i.key === sectionKey);
  const start = useRef(null);
  const swiped = useRef(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* a short pause before sliding, so the ripple under the finger can be seen */
  const openSection = (key) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSectionKey(key), 160);
  };

  /* Escape: step back, then close */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (sectionKey) setSectionKey(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sectionKey, onClose, setSectionKey]);

  /* swipe right on a section = Back (only a clearly sideways swipe, so scrolling is never mistaken for it) */
  const onPointerDown = (e) => {
    start.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
  };
  const onPointerUp = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (dx > 70 && dx > Math.abs(dy) * 1.5) {
      swiped.current = true;
      setSectionKey(null);
    }
  };
  /* a swipe that ends on a link must not also open that link */
  const onClickCapture = (e) => {
    if (!swiped.current) return;
    swiped.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  let row = 0; // running number for the one-after-another entrance on level 2

  return (
    <MotionConfig reducedMotion="user">
      {/* absolute: it hangs below the header without changing the header's own height */}
      <motion.div
        id="mobile-menu"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.24, ease: EASE }}
        className="absolute inset-x-0 top-full flex h-[calc(100dvh-100%)] flex-col border-t border-slate-200 bg-white lg:hidden"
      >
        <div className="relative mx-auto w-full max-w-xl flex-1 overflow-hidden">
          {/* ── level 1: the five sections ── */}
          <motion.div
            className="absolute inset-0 overflow-y-auto overscroll-contain px-4 py-4"
            animate={{ x: section ? "-30%" : "0%", opacity: section ? 0 : 1 }}
            transition={{ duration: 0.24, ease: EASE }}
            inert={!!section}
          >
            <p className="mb-3 px-1 text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Explore Magic Bus</p>
            <ul className="space-y-2.5">
              {items.map((item, i) => {
                const look = SECTION_LOOK[item.key] || SECTION_LOOK.about;
                const links = allLinks(item);
                const here = links.some((l) => l.path === pathname);
                return (
                  <motion.li key={item.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.045, duration: 0.25, ease: EASE }}>
                    <Touchable
                      onClick={() => openSection(item.key)}
                      aria-haspopup="true"
                      className={`flex w-full items-center gap-3.5 rounded-2xl border px-3.5 py-3.5 text-left shadow-sm active:border-brand-yellow ${here ? "border-brand-yellow bg-brand-yellow/10" : "border-slate-200 bg-white"}`}
                    >
                      <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${look.tile}`}>
                        <look.icon className="h-6 w-6" />
                      </span>
                      <span className="relative min-w-0 flex-1">
                        <span className="block text-lg font-bold leading-tight text-slate-900">{item.label}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-slate-500">{look.sub}</span>
                      </span>
                      <ChevronRight className="relative h-5 w-5 shrink-0 text-brand-red" />
                    </Touchable>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* ── level 2: the pages of one section ── */}
          <AnimatePresence>
            {section && (
              <motion.div
                key={section.key}
                aria-label={section.label}
                role="group"
                className="absolute inset-0 flex touch-pan-y flex-col bg-white"
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.28, ease: EASE }}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onClickCapture={onClickCapture}
                onDragStartCapture={(e) => e.preventDefault()}
              >
                <div className="flex-1 touch-pan-y overflow-y-auto overscroll-contain px-3 py-3">
                  {section.groups ? (
                    section.groups.map((group) =>
                      /* programmes: closed cards */
                      group.path && group.items.length > 0 ? (
                        <ProgrammeGroup key={group.title} group={group} current={pathname} onClose={onClose} />
                      ) : (
                        <div key={group.title} className="mb-4 last:mb-0">
                          {group.path ? (
                            <Touchable
                              to={group.path}
                              onClick={onClose}
                              className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white"
                            >
                              <span className="relative text-[17px] font-bold leading-snug">{group.title}</span>
                              <ArrowRight className="relative mr-2 h-5 w-5 shrink-0 text-brand-yellow" />
                            </Touchable>
                          ) : (
                            <p className="mb-1 px-3 pt-1 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">{group.title}</p>
                          )}
                          <ul className="space-y-0.5">
                            {group.items.map((link) => (
                              <PageRow key={link.label} link={link} current={pathname} onClose={onClose} index={row++} />
                            ))}
                          </ul>
                        </div>
                      )
                    )
                  ) : (
                    <ul className="space-y-0.5">
                      {section.items.map((link, i) => (
                        <PageRow key={link.label} link={link} current={pathname} onClose={onClose} index={i} />
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── small close button, always within thumb reach (also inside a section, where the top button means "back") ── */}
        <div className="flex shrink-0 justify-center py-2">
          <Touchable
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white shadow-md"
          >
            <X className="relative h-5 w-5" />
          </Touchable>
        </div>

        {/* ── pinned footer ── */}
        <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
            <Touchable to="/contact" onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-base font-bold text-slate-800">
              <Mail className="relative h-5 w-5 text-slate-500" />
              <span className="relative">Contact Us</span>
            </Touchable>
            <Touchable to="/partner" onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-red text-base font-bold text-white">
              <Handshake className="relative h-5 w-5" />
              <span className="relative">Partner</span>
            </Touchable>
          </div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
