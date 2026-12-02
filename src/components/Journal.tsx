import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JOURNAL_ENTRIES } from "@/data/content";

export function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:mb-14"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Behance
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-text-primary">
              Mais{" "}
              <span className="font-display italic font-normal">projetos</span>
            </h2>
            <p className="mt-3 max-w-md text-sm md:text-base text-muted">
              Landing pages e projetos publicados no Behance (Metropet, Planos
              Metropax entre outros).
            </p>
          </div>

          <a
            href="https://www.behance.net/vinciuazeredo"
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex self-start sm:self-auto rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm text-text-primary transition-colors duration-300 group-hover:border-transparent">
              <span>Ver no Behance</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </a>
        </motion.div>
        <div className="flex flex-col gap-4">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.a
              key={entry.id}
              href={entry.href}
              target={entry.external ? "_blank" : undefined}
              rel={entry.external ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.07,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
              className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-[40px] sm:rounded-full border border-stroke bg-surface/30 p-4 pr-6 transition-all duration-300 hover:bg-surface hover:border-white/15"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-stroke bg-bg">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base md:text-lg font-normal text-text-primary transition-colors group-hover:text-white">
                  {entry.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs md:text-sm text-muted">
                  {entry.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 text-xs text-muted shrink-0">
                <span>{entry.readTime}</span>
                <span className="h-1 w-1 rounded-full bg-stroke" />
                <span>{entry.date}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-stroke text-text-primary transition-all duration-200 group-hover:border-transparent group-hover:accent-gradient group-hover:text-bg">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
