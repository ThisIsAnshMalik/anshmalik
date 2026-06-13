"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="border-y border-card-border bg-card/30 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
            Skills
          </h2>
          <p className="mb-8 text-2xl font-bold tracking-tight sm:mb-12 sm:text-4xl">
            Tools & technologies I work with
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-2xl border border-card-border bg-card p-6"
              >
                <h3 className="mb-4 font-semibold text-accent">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-card-border bg-background px-3 py-1 text-sm text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
