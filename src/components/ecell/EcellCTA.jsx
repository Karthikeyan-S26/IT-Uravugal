import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";


export default function EcellCTA({ href = "https://csea.psgtech.ac.in/ecell" }) {
  return (
    <section id="ecell" className="relative w-full px-4 py-10 sm:px-8 sm:py-20 md:px-[10%]">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit the E-Cell website (opens in a new tab)"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex flex-col items-center gap-6 overflow-hidden rounded-[28px] !font-normal !no-underline hover:!no-underline focus:!bg-white focus-visible:!outline-none border border-[#3b82f6]/15 bg-white px-6 py-8 text-center shadow-[0_24px_60px_-36px_rgba(37,99,235,0.45)] outline-none transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-34px_rgba(37,99,235,0.55)] focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-4 sm:flex-row sm:gap-10 sm:px-10 sm:py-10 sm:text-left"
      >
        {/* Soft sky-blue wash, matching the logo's gradient */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 90% at 100% 0%, rgba(56,189,248,0.16), transparent 60%), radial-gradient(50% 80% at 0% 100%, rgba(37,99,235,0.10), transparent 60%)",
          }}
        />

        {/* Logo */}
        <span className="relative flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#fbfbfb] ring-1 ring-black/5 sm:h-40 sm:w-40">
          <img
            src="/images/ecell/ecell-logo.webp"
            alt="E-Cell logo"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
            draggable={false}
          />
        </span>

        {/* Copy */}
        <span className="relative flex flex-1 flex-col items-center sm:items-start">
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#2563eb] sm:text-xs">
            E-Cell · Entrepreneurship Cell
          </span>
          <span className="mt-2 text-[26px] font-medium leading-[1.08] tracking-[-0.03em] text-[#1e293b] sm:text-[34px] lg:text-[40px]">
            Got an idea?{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#38bdf8] bg-clip-text text-transparent">
              Make it a startup.
            </span>
          </span>
          <span className="mt-3 max-w-[620px] text-[13px] font-normal leading-relaxed text-slate-500 sm:text-[15px]">
            Every big company started as a small idea someone refused to let go of. The Entrepreneurship Cell is where
            students turn those ideas into real ventures: brainstorming problems worth solving, finding teammates and
            co-founders, learning from founders and mentors, and pitching with confidence. Whether you have a business
            plan or just a spark, E-Cell gives you the people, the push and the platform to start building.
          </span>
          <span className="mt-4 flex flex-wrap justify-center gap-1.5 sm:justify-start">
            {["Ideation", "Mentorship", "Founder talks", "Pitching", "Startup community"].map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#eff6ff] px-3 py-1 text-[11px] font-semibold text-[#2563eb] ring-1 ring-[#3b82f6]/15 sm:text-[12px]"
              >
                {t}
              </span>
            ))}
          </span>
        </span>

        {/* Button */}
        <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.8)] sm:text-[15px]">
          Explore E-Cell
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
        </span>
      </motion.a>
    </section>
  );
}