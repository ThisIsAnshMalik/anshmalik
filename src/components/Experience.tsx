"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="border-y border-card-border bg-card/30 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
            Experience
          </h2>
          <p className="mb-8 text-2xl font-bold tracking-tight sm:mb-12 sm:text-4xl">
            Where I&apos;ve worked
          </p>

          <div className="relative space-y-8 before:absolute before:top-2 before:left-[7px] before:h-[calc(100%-16px)] before:w-px before:bg-card-border">
            {experience.map((job, index) => (
              <motion.div
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative pl-8"
              >
                <div className="absolute top-2 left-0 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background" />
                <div className="rounded-2xl border border-card-border bg-card p-6">
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <span className="font-mono text-sm text-accent">
                      {job.period}
                    </span>
                  </div>
                  <p className="mb-3 text-sm font-medium text-muted">
                    {job.company}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    {job.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
