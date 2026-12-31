import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";


export default function AnnouncementPopup({
  imageSrc = "/c50regclose.jpeg",
  imageAlt = "Compute 50 registrations closing soon",
  eyebrow = "Closing soon",
  title = "Registrations close on 22 November",
  href = "https://csea.psgtech.ac.in/compute50",
  ctaLabel = "Register now",
  oncePerSession = false,
  storageKey = "c50-regclose-popup",
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (oncePerSession && sessionStorage.getItem(storageKey) === "seen") return;
    setOpen(true);
  }, [oncePerSession, storageKey]);

  const close = useCallback(() => {
    setOpen(false);
    if (oncePerSession) sessionStorage.setItem(storageKey, "seen");
  }, [oncePerSession, storageKey]);

  // Lock background scroll and allow Escape to dismiss while open.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100000] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Announcement"
        >
          {/* Blue-tinted, blurred backdrop */}
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 38%, rgba(82,39,255,0.33), rgba(5,3,15,0.82))",
            }}
          />

          {/* Card */}
          <motion.div
            className="relative mx-auto flex max-h-[92vh] w-auto max-w-[94vw] flex-col overflow-hidden rounded-[32px] bg-white shadow-2xl ring-1 ring-black/5 sm:rounded-[36px]"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Brand accent hairline */}
            <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#B497CF] via-[#5227FF] to-[#0026ff]" />

            {/* Floating glass close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close announcement"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/80 text-neutral-600 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:text-neutral-900 active:scale-95 cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[2]" />
            </button>

            {/* Poster — fills the card, scales to fit any aspect ratio */}
            <div className="flex items-center justify-center bg-white px-5 pt-5 pb-4 sm:px-8 sm:pt-8 sm:pb-6">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="max-h-[70vh] w-auto max-w-[86vw] rounded-xl border border-black/5 object-contain shadow-md sm:max-w-[560px] sm:rounded-[20px]"
                draggable={false}
              />
            </div>

            {/* Branded footer band */}
            <div className="flex shrink-0 items-center justify-between gap-4 px-5 pb-5 pt-1 sm:px-8 sm:pb-8 sm:pt-1.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#5227FF] to-[#0026ff]" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#5258FF]">
                    {eyebrow}
                  </p>
                  <p className="truncate text-[15px] font-medium tracking-[-0.01em] text-neutral-900">
                    {title}
                  </p>
                </div>
              </div>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#5227FF] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-all hover:bg-[#3f1fd6] active:scale-95"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}