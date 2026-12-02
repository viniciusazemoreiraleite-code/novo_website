import { motion } from "framer-motion";
import { STATS } from "@/data/content";

export function Stats() {
  return (
    <section
      id="stats"
      className="border-t border-stroke bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r last:border-b-0 last:md:border-r-0 border-stroke pb-8 last:pb-0 md:pb-0 md:pr-8 last:md:pr-0"
            >
              <span className="font-display italic text-6xl md:text-7xl lg:text-8xl tracking-tight text-text-primary leading-none">
                {stat.value}
              </span>
              <span className="mt-3 text-xs uppercase tracking-[0.25em] text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
