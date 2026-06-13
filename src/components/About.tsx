"use client";

import { motion } from "framer-motion";
import { about, education } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
            About
          </h2>
          <p className="mb-8 text-2xl font-bold tracking-tight sm:mb-12 sm:text-4xl">
            Building apps people love to use
          </p>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-4 text-muted leading-relaxed">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
              <p className="text-sm">
                <span className="font-medium text-foreground">{education.degree}</span>
                <br />
                {education.school} · {education.period}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-card-border bg-card p-5 text-center sm:p-6"
                >
                  <p className="mb-1 text-xl font-bold leading-tight text-accent sm:text-2xl md:text-3xl">
                    {item.value}
                  </p>
                  <p className="text-sm text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
