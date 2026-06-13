"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Code2, Globe, Lightbulb } from "lucide-react";
import { hero, siteConfig } from "@/data/portfolio";

const highlightIcons = [Globe, Code2, Lightbulb];

function HeroTitle({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-2 text-base text-foreground/90 sm:mb-3 sm:text-lg">
        {hero.greeting}{" "}
        <span className="font-medium text-foreground">
          {siteConfig.name.split(" ")[0]}
        </span>
      </p>
      <h1 className="text-xl font-bold leading-[1.2] tracking-tight text-foreground uppercase sm:text-3xl lg:text-4xl">
        {hero.headline}
      </h1>
    </div>
  );
}

function HeroDetails({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <p className="mb-5 text-sm leading-relaxed text-muted sm:text-base">
        {hero.subtitle}
      </p>

      <div className="mb-6 h-px w-32 bg-amber-500/90 sm:mb-8 sm:w-48" />

      <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-10">
        {hero.highlights.map((item, index) => {
          const Icon = highlightIcons[index];
          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col items-center sm:items-start"
            >
              <Icon
                size={22}
                className="mb-1.5 text-amber-500 sm:mb-2"
                strokeWidth={1.5}
              />
              <p className="w-full text-center text-[10px] font-medium leading-tight text-foreground sm:text-left sm:text-xs">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative w-full">
      {/* Mobile — title on image bottom-left, rest below */}
      <div className="sm:hidden">
        <div className="relative mt-16 aspect-[4/3] w-full overflow-hidden">
          <Image
            src={siteConfig.heroBackground}
            alt={siteConfig.name}
            fill
            priority
            className="object-cover object-[75%_center]"
            sizes="100vw"
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-0 left-0 z-10 max-w-[90%] p-5 [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]"
          >
            <HeroTitle />
          </motion.div>
        </div>
        <div className="bg-background px-5 py-8">
          <HeroDetails />
        </div>
      </div>

      {/* Desktop — full image with all content overlay */}
      <div className="relative hidden sm:block">
        <Image
          src={siteConfig.heroBackground}
          alt=""
          width={1920}
          height={1080}
          priority
          className="block h-auto w-full"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="w-full px-[8%] lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-md lg:max-w-xl"
            >
              <div className="mb-4">
                <HeroTitle />
              </div>
              <HeroDetails />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
