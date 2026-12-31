import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Images,
  Expand,
} from "lucide-react";
import { COMPUTE50_INTRO, COMPUTE50_EVENTS, COMPUTE50_PHOTOS } from "./compute50Data";

function Lightbox({ photos, index, onClose, onStep }) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onStep]);

  const photo = index !== null ? photos[index] : null;

  // Portal to <body>: the page sits inside ScrollSmoother's transformed
  // .content wrapper, which would otherwise break position: fixed.
  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#05030f]/90 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
        >
          <motion.img
            key={photo.src}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            src={photo.src}
            alt={photo.alt}
            className="max-h-[82vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.25em] text-white/70">
            {photo.alt} · {index + 1}/{photos.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onStep(-1); }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onStep(1); }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: i * 0.08 } }),
};
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.25 } };


/* ───────────────────────── Event selector ───────────────────────── */

const pad2 = (n) => String(n).padStart(2, "0");
const photosFor = (id) => COMPUTE50_PHOTOS.filter((p) => p.event === id);

function EventSelector({ activeIndex, onSelect }) {
  return (
    <div className="relative">
      {/* Rail that the cards hang from (desktop) */}
      <motion.div
        aria-hidden
        className="absolute left-0 right-0 top-0 hidden h-px origin-left lg:block"
        style={{ background: "linear-gradient(90deg, rgba(30,58,138,0.15), #3B50F0 70%, #E0A33A)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <div
        role="tablist"
        aria-label="Compute 50 events"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-3 lg:pt-5"
      >
        {COMPUTE50_EVENTS.map((event, i) => {
          const active = i === activeIndex;
          const count = photosFor(event.id).length;
          return (
            <motion.button
              key={event.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="compute50-panel"
              onClick={() => onSelect(i)}
              variants={fadeUp}
              custom={i + 1}
              {...inView}
              className={
                "group relative w-[68%] shrink-0 snap-start overflow-hidden rounded-2xl border p-3.5 sm:w-auto sm:p-4 text-left transition-[border-color,box-shadow,transform] duration-300 cursor-pointer " +
                (active
                  ? "border-transparent shadow-[0_16px_34px_-18px_rgba(59,80,240,0.75)]"
                  : "border-black/[0.07] bg-white/80 hover:-translate-y-0.5 hover:border-[#3D63F5]/40 hover:shadow-[0_12px_26px_-20px_rgba(61,99,245,0.6)]")
              }
            >
              {/* Node on the rail */}
              <span
                aria-hidden
                className={
                  "absolute -top-[23px] left-5 z-10 hidden h-3 w-3 rounded-full lg:block " +
                  (active ? "bg-[#3B50F0] shadow-[0_0_0_6px_rgba(59,80,240,0.15)]" : "bg-white ring-2 ring-[#3D63F5]/40")
                }
              />
              {/* Active fill slides between cards */}
              {active && (
                <motion.span
                  layoutId="c50-active-event"
                  className="absolute inset-0 rounded-2xl bg-[#3B50F0]"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative flex items-baseline justify-between gap-2">
                <span
                  className={
                    "text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] " +
                    (active ? "text-white/75" : "text-[#3D63F5]")
                  }
                >
                  {event.type}
                </span>
                <span
                  className={
                    "text-[20px] sm:text-[24px] font-medium leading-none tabular-nums tracking-[-0.04em] transition-colors " +
                    (active ? "text-white" : "text-[#3D63F5]/25 group-hover:text-[#3D63F5]/60")
                  }
                >
                  {pad2(i + 1)}
                </span>
              </span>
              <span
                className={
                  "relative mt-2 block line-clamp-2 text-[13.5px] sm:text-[14.5px] font-medium leading-snug tracking-[-0.01em] " +
                  (active ? "text-white" : "text-neutral-900")
                }
              >
                {event.title}
              </span>
              <span
                className={
                  "relative mt-2.5 flex items-center justify-between gap-2 text-[11px] " +
                  (active ? "text-white/75" : "text-black/45")
                }
              >
                <span className="truncate">{event.date}</span>
                {count > 0 && (
                  <span
                    className={
                      "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-semibold " +
                      (active ? "bg-white/15 text-white" : "bg-[#EEF1FF] text-[#3D63F5]")
                    }
                  >
                    <Images className="h-3 w-3" /> {count}
                  </span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── Photo viewer ───────────────────────── */

const AUTOPLAY_MS = 4500;
const slide = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

function PhotoViewer({ photos, index, dir, onStep, onJump, onEnlarge, paused }) {
  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const inViewNow = useInView(stageRef, { amount: 0.5 });
  const [hovered, setHovered] = useState(false);
  const [touched, setTouched] = useState(false); // hide the hint after first use
  const reduceMotion = useReducedMotion();
  const photo = photos[index];
  const playing = photos.length > 1 && inViewNow && !hovered && !paused && !reduceMotion;

  // Auto-advance; restarts whenever the photo changes.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => onStep(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, index, onStep]);

  // Keep the active thumbnail visible inside the strip (without moving the page).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index];
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const go = (d) => {
    setTouched(true);
    onStep(d);
  };

  if (!photo) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-[#3D63F5]/25 bg-white/60 text-[12px] uppercase tracking-[0.25em] text-[#3D63F5]/60">
        Photos coming soon
      </div>
    );
  }

  return (
    <div>
      {/* Hint so visitors know the photos can be browsed */}
      <div className="mb-2.5 flex items-center justify-between gap-3 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.22em] text-[#3D63F5]">
          <Images className="h-3.5 w-3.5" /> Browse {photos.length} photos
        </span>
        <AnimatePresence>
          {!touched && photos.length > 1 && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="hidden items-center gap-1 text-black/45 sm:inline-flex"
            >
              Use the arrows, thumbnails or
              <kbd className="rounded border border-black/10 bg-white px-1 font-sans text-[10px]">←</kbd>
              <kbd className="rounded border border-black/10 bg-white px-1 font-sans text-[10px]">→</kbd>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Stage */}
      <div
        ref={stageRef}
        className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e4e7ff] ring-1 ring-black/5 sm:aspect-[16/10]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={photo.src}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute inset-0"
            drag={photos.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            {/* Blurred fill so portrait and landscape photos both sit nicely, uncropped */}
            <img
              src={photo.src}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
              draggable={false}
            />
            <img
              src={photo.src}
              alt={photo.alt}
              className="absolute inset-0 h-full w-full cursor-zoom-in object-contain"
              draggable={false}
              onClick={() => onEnlarge(index)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1640]/70 via-[#0b1640]/25 to-transparent px-4 pb-3.5 pt-12 sm:px-5">
          <AnimatePresence mode="wait">
            <motion.p
              key={photo.src}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[12.5px] sm:text-[14px] font-medium text-white"
            >
              {photo.alt}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Counter + enlarge */}
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#1e1a4d] backdrop-blur">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={() => onEnlarge(index)}
          aria-label="Enlarge photo"
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#1e1a4d] backdrop-blur transition-colors hover:bg-white cursor-pointer"
        >
          <Expand className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Enlarge</span>
        </button>

        {/* Arrows: always visible, so it's clear there is more to see */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1e1a4d] shadow-md backdrop-blur transition-transform hover:scale-105 active:scale-95 cursor-pointer sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1e1a4d] shadow-md backdrop-blur transition-transform hover:scale-105 active:scale-95 cursor-pointer sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
              {/* Gentle nudge until the visitor first interacts */}
              {!touched && (
                <span aria-hidden className="absolute inset-0 rounded-full ring-2 ring-white/80 animate-ping" />
              )}
            </button>
          </>
        )}

        {/* Auto-advance progress */}
        {photos.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
            <motion.div
              key={`${photo.src}-${playing}`}
              className="h-full origin-left bg-[#E0A33A]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: playing ? 1 : 0 }}
              transition={{ duration: playing ? AUTOPLAY_MS / 1000 : 0.2, ease: "linear" }}
            />
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <div ref={stripRef} className="mt-2.5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => {
                setTouched(true);
                onJump(i);
              }}
              aria-label={`Show photo ${i + 1}: ${p.alt}`}
              aria-current={i === index}
              className={
                "relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-lg transition-all duration-300 cursor-pointer sm:h-14 sm:w-20 " +
                (i === index
                  ? "ring-2 ring-[#3B50F0] ring-offset-2 ring-offset-[#F6F7FF]"
                  : "opacity-55 hover:opacity-100")
              }
            >
              <img
                src={p.src}
                alt=""
                loading="lazy"
                style={{ objectPosition: p.focus || "50% 35%" }}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── Event details ───────────────────────── */

function EventDetails({ event }) {
  return (
    <div className="flex h-full flex-col">
      <h3 className="text-[clamp(20px,2vw,28px)] font-medium leading-[1.12] tracking-[-0.025em] text-neutral-900">
        {event.title}
      </h3>
      <p className="mt-3 text-[14px] font-medium text-neutral-800">{event.speaker}</p>
      <p className="text-[12.5px] text-black/50">{event.designation}</p>

      <div className="mt-3.5 flex flex-wrap gap-1.5 text-[11.5px] text-black/60">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 ring-1 ring-black/5">
          <Calendar className="h-3.5 w-3.5 text-[#3D63F5]" /> {event.date}
        </span>
        {event.venue && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 ring-1 ring-black/5">
            <MapPin className="h-3.5 w-3.5 text-[#3D63F5]" /> {event.venue}
          </span>
        )}
      </div>

      <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-relaxed text-black/65">{event.summary}</p>
    </div>
  );
}

/* ───────────────────────── Event stepper (top-right of the panel) ───────────────────────── */

function EventStepper({ index, onSelect }) {
  const total = COMPUTE50_EVENTS.length;
  const prev = COMPUTE50_EVENTS[index - 1];
  const next = COMPUTE50_EVENTS[index + 1];
  const label = (e, i) => (e.type === "Lecture" ? `Lecture ${pad2(i + 1)}` : e.type);

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        disabled={!prev}
        onClick={() => onSelect(index - 1)}
        aria-label={prev ? `Previous event: ${label(prev, index - 1)}` : "No previous event"}
        className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-[#3B50F0]/30 bg-white px-3 text-[12px] font-semibold text-[#3B50F0] shadow-sm transition-all enabled:hover:border-[#3B50F0] enabled:hover:bg-[#EEF1FF] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-enabled:group-hover:-translate-x-0.5" />
        <span className="hidden sm:inline">{prev ? label(prev, index - 1) : "Previous"}</span>
      </button>
      <span className="px-1 text-[11px] font-semibold tabular-nums text-black/40">
        {pad2(index + 1)} / {pad2(total)}
      </span>
      <button
        type="button"
        disabled={!next}
        onClick={() => onSelect(index + 1)}
        aria-label={next ? `Next event: ${label(next, index + 1)}` : "No next event"}
        className="group relative inline-flex h-9 items-center gap-1.5 rounded-full bg-[#3B50F0] px-3.5 text-[12px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(59,80,240,0.8)] transition-all enabled:hover:bg-[#2c3fd6] enabled:active:scale-95 disabled:cursor-not-allowed disabled:bg-[#3B50F0]/35 disabled:shadow-none cursor-pointer"
      >
        <span className="hidden sm:inline">{next ? `Next: ${label(next, index + 1)}` : "Next"}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-enabled:group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export default function Compute50Section() {
  // Open on the first event that has photos.
  const [eventIndex, setEventIndex] = useState(() =>
    Math.max(0, COMPUTE50_EVENTS.findIndex((e) => photosFor(e.id).length > 0))
  );
  const [eventDir, setEventDir] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [photoDir, setPhotoDir] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const event = COMPUTE50_EVENTS[eventIndex];
  const photos = useMemo(() => photosFor(event.id), [event.id]);

  const selectEvent = useCallback(
    (i) => {
      if (i < 0 || i >= COMPUTE50_EVENTS.length || i === eventIndex) return;
      setEventDir(i > eventIndex ? 1 : -1);
      setEventIndex(i);
      setPhotoDir(1);
      setPhotoIndex(0);
    },
    [eventIndex]
  );

  const stepPhoto = useCallback(
    (d) => {
      if (photos.length < 2) return;
      setPhotoDir(d);
      setPhotoIndex((i) => (i + d + photos.length) % photos.length);
    },
    [photos.length]
  );

  const jumpPhoto = useCallback(
    (i) => {
      setPhotoDir(i >= photoIndex ? 1 : -1);
      setPhotoIndex(i);
    },
    [photoIndex]
  );

  const onKeyDown = (e) => {
    if (lightboxOpen) return;
    if (e.key === "ArrowRight") stepPhoto(1);
    if (e.key === "ArrowLeft") stepPhoto(-1);
  };

  // Panel height can change between events; let ScrollSmoother re-measure.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(t);
  }, [eventIndex]);

  return (
    <section id="compute50" onKeyDown={onKeyDown} className="relative w-full px-2 sm:px-4 py-6 sm:py-10">
      <style>{`
        @keyframes c50-drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-3%,4%) scale(1.06); } }
        @media (prefers-reduced-motion: reduce) { .c50-anim { animation: none !important; } }
      `}</style>

      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] border border-[#3D63F5]/10 bg-[#F6F7FF] text-neutral-900">
        {/* Atmosphere: soft drifting brand glows + hairline grid (echoes the hero) */}
        <div
          aria-hidden
          className="c50-anim pointer-events-none absolute -right-[10%] -top-[20%] h-[70%] w-[60%] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(125,160,245,0.55), transparent)", animation: "c50-drift 14s ease-in-out infinite" }}
        />
        <div
          aria-hidden
          className="c50-anim pointer-events-none absolute -bottom-[15%] -left-[10%] h-[60%] w-[55%] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(61,99,245,0.22), transparent)", animation: "c50-drift 18s ease-in-out infinite reverse" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(61,99,245,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(61,99,245,0.08) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
          }}
        />

        <div className="relative px-5 sm:px-10 md:px-[7%] pt-7 sm:pt-10 pb-6 sm:pb-10">
          {/* ── Header ── */}
          <motion.p
            variants={fadeUp}
            {...inView}
            className="text-[11px] sm:text-sm font-semibold uppercase tracking-[0.35em] text-[#3D63F5]"
          >
            {COMPUTE50_INTRO.eyebrow}
          </motion.p>

          <div className="mt-3 sm:mt-4 grid gap-5 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
            <h2 className="relative w-[min(60vw,280px)] lg:w-[clamp(240px,21vw,320px)]">
              <span className="sr-only">Compute 50 Celebration</span>
              {/* Soft navy + gold halo behind the logo, echoing its colours */}
              <span
                aria-hidden
                className="c50-anim absolute inset-[8%] -z-0 rounded-full blur-3xl"
                style={{
                  background: "radial-gradient(closest-side, rgba(224,163,58,0.35), rgba(59,80,240,0.18) 60%, transparent)",
                  animation: "c50-drift 12s ease-in-out infinite",
                }}
              />
              <motion.img
                src="/images/compute50/compute50-logo.webp"
                alt=""
                aria-hidden
                draggable={false}
                className="relative block h-auto w-full select-none drop-shadow-[0_18px_30px_rgba(30,58,138,0.18)]"
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                whileHover={{ scale: 1.03, rotate: -0.6 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
              <motion.span
                variants={fadeUp}
                custom={3}
                {...inView}
                className="mt-2 flex items-center justify-center gap-3 text-[clamp(11px,0.9vw,13px)] font-semibold uppercase tracking-[0.45em] text-[#1e3a8a]"
              >
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E0A33A]" />
                Celebration
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E0A33A]" />
              </motion.span>
            </h2>

            <div className="max-w-[560px]">
              <motion.p
                variants={fadeUp}
                custom={2}
                {...inView}
                className="text-[clamp(20px,2vw,30px)] font-medium leading-[1.1] tracking-[-0.03em] text-neutral-900"
              >
                {COMPUTE50_INTRO.theme}
              </motion.p>
              <motion.p variants={fadeUp} custom={3} {...inView} className="mt-2 sm:mt-3 text-[13px] sm:text-[15px] leading-relaxed text-black/60">
                {COMPUTE50_INTRO.description}
              </motion.p>

              {COMPUTE50_INTRO.stats?.length > 0 && (
                <dl className="mt-4 sm:mt-5 grid grid-cols-3 gap-4 border-t border-[#3D63F5]/15 pt-4">
                  {COMPUTE50_INTRO.stats.map((s, i) => (
                    <motion.div key={s.label} variants={fadeUp} custom={4 + i} {...inView}>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="text-[24px] sm:text-[30px] font-medium leading-none tracking-[-0.04em] tabular-nums text-[#1e3a8a]">
                        {s.value}
                      </dd>
                      <dd className="mt-1 text-[11px] sm:text-[12px] leading-snug text-black/50">{s.label}</dd>
                    </motion.div>
                  ))}
                </dl>
              )}

              {COMPUTE50_INTRO.link && (
                <motion.a
                  variants={fadeUp}
                  custom={7}
                  {...inView}
                  href={COMPUTE50_INTRO.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#3B50F0] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(59,80,240,0.8)] transition-colors hover:bg-[#2c3fd6]"
                >
                  Visit Compute 50
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              )}
            </div>
          </div>

          {/* ── The series: pick an event ── */}
          <div className="mt-8 sm:mt-12">
            <div className="mb-3.5 flex items-end justify-between gap-4">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-black/45">The series</p>
              <p className="text-[11px] sm:text-[12px] text-black/45">Pick an event to see its story and photos</p>
            </div>
            <EventSelector activeIndex={eventIndex} onSelect={selectEvent} />
          </div>

          {/* ── Selected event: label + prev/next, sitting above the panel ── */}
          <div className="mt-5 sm:mt-6 mb-2.5 flex items-center justify-between gap-3 px-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={event.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#3D63F5]"
                >
                  {event.type === "Lecture" ? `Lecture ${pad2(eventIndex + 1)}` : event.type}
                </motion.p>
              </AnimatePresence>
              <EventStepper index={eventIndex} onSelect={selectEvent} />
            </div>


          {/* ── Selected event: details + photo viewer ── */}
          <div
            id="compute50-panel"
            role="tabpanel"
            aria-label={event.title}
            className="relative overflow-hidden rounded-[22px] border border-white/80 bg-white/55 p-4 shadow-[0_24px_60px_-40px_rgba(30,26,77,0.45)] backdrop-blur-sm sm:p-6"
          >
            <AnimatePresence mode="wait" initial={false} custom={eventDir}>
              <motion.div
                key={event.id}
                custom={eventDir}
                initial={{ opacity: 0, x: eventDir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: eventDir * -40 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-8"
              >
                <div className="order-2 min-w-0 lg:order-1">
                  <EventDetails event={event} />
                </div>
                <div className="order-1 min-w-0 lg:order-2">
                  <PhotoViewer
                    photos={photos}
                    index={photoIndex}
                    dir={photoDir}
                    onStep={stepPhoto}
                    onJump={jumpPhoto}
                    onEnlarge={() => setLightboxOpen(true)}
                    paused={lightboxOpen}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Lightbox
        photos={photos}
        index={lightboxOpen ? photoIndex : null}
        onClose={() => setLightboxOpen(false)}
        onStep={stepPhoto}
      />
    </section>
  );
}