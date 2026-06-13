"use client";

import { motion } from "framer-motion";
import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { siteConfig } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-card-border bg-card p-6 text-center sm:p-10 md:p-16 glow"
        >
          <h2 className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
            Contact
          </h2>
          <p className="mb-4 text-2xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something together
          </p>
          <p className="mx-auto mb-10 max-w-xl text-muted">
            Have a project in mind or want to chat about Flutter? I&apos;m always
            open to interesting opportunities and collaborations.
          </p>

          <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-background transition-transform hover:scale-105 sm:w-auto sm:px-8 sm:text-base"
            >
              <Mail size={18} className="shrink-0" />
              <span className="min-w-0 break-all sm:break-normal">{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-card-border px-4 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent sm:w-auto sm:px-8 sm:text-base"
            >
              <Phone size={18} className="shrink-0" />
              {siteConfig.phone}
            </a>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-6">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              {siteConfig.location}
            </span>
            {siteConfig.resume && (
              <a
                href={siteConfig.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <FileDown size={16} />
                Download Resume
              </a>
            )}
            {siteConfig.github && (
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>
            )}
            {siteConfig.linkedin && (
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
