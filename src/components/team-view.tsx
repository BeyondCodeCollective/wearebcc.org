"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Brain,
  Lightbulb,
  Briefcase,
} from "@phosphor-icons/react";
import { Nav } from "@/components/nav";
import type { TeamPageContent } from "@/lib/legacy-content";

const MISSION_ICONS = [Brain, Lightbulb, Briefcase];

/** The team page. Every word and picture comes in as content: from Payload, or from the file copy. */
export function TeamView({ content }: { content: TeamPageContent }) {
  const { hero, founder, leaders, edQuote, council, founderQuote, mission, back } = content;

  return (
    <div className="min-h-screen bg-off-white">
      <Nav variant="light" />

      {/* Hero */}
      <section className="px-6 pt-28 pb-0 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs tracking-wider text-cobalt"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {hero.label}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-4 font-heading text-[clamp(2.5rem,5vw,4rem)] leading-[0.85] text-true-black"
          >
            {hero.headline1}
            <br />
            <span className="text-cobalt">{hero.headline2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-grey-3 sm:text-base"
          >
            {hero.description}
          </motion.p>
        </div>
      </section>

      {/* Founder — Cristina Mancini */}
      <section className="bg-off-white px-6 py-10 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col items-end"
            >
              <p
                className="mb-4 w-full max-w-[375px] font-mono text-xs tracking-wider uppercase text-cobalt"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {founder.label}
              </p>
              <div
                className="relative aspect-[3/4] max-h-[500px] w-full max-w-[375px] overflow-hidden"
            >
              <Image
                src={founder.image}
                alt={`${founder.name}, ${founder.role}`}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col justify-start lg:pt-[calc(1rem+1.25rem)]"
            >
              <h2 className="font-heading text-[clamp(2rem,5vw,3.5rem)] leading-[0.9] text-true-black">
                <a
                  href="https://www.linkedin.com/in/crisbmancini/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cobalt"
                >
                  {founder.name}
                </a>
              </h2>
              <p
                className="mt-2 font-mono text-xs tracking-wider text-cobalt"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {founder.title}
              </p>

              <p className="mt-6 text-base leading-relaxed text-grey-3 sm:text-base">
                {founder.bio}
              </p>

              <blockquote className="mt-6 border-l-4 border-cobalt pl-4 sm:pl-6">
                <p className="text-sm italic leading-relaxed text-true-black sm:text-base">
                  {founder.quote}
                </p>
                <cite
                  className="mt-3 block not-italic font-mono text-xs tracking-wider text-cobalt"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  — {founder.quoteAttribution}
                </cite>
              </blockquote>

              <div className="mt-8">
                <p
                  className="font-mono text-xs tracking-wider text-true-black/50"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {founder.asSeenOn}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 sm:gap-6">
                  {founder.press.map((outlet) => (
                    <a
                      key={outlet.name}
                      href={outlet.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading text-sm text-true-black/60 transition-colors hover:text-cobalt"
                    >
                      {outlet.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership — Mica, Jihan, Ramon */}
      <section className="px-6 pt-14 pb-0 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:gap-10">
            {leaders.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + 0.15 * i, duration: 0.6 }}
                className="group"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="mt-4">
                  <p className="font-heading text-[clamp(1.25rem,2.5vw,1.75rem)] leading-[0.9] text-true-black">
                    {leader.name}
                  </p>
                  <p
                    className="mt-2 font-mono text-xs tracking-wider text-cobalt"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {leader.role.toUpperCase()}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-grey-3">
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mica Le John Quote */}
      <section className="mt-16 bg-cobalt px-6 py-16 lg:mt-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-lg leading-relaxed text-off-white/90 italic sm:text-xl lg:text-2xl">
            &ldquo;{edQuote.quote}&rdquo;
          </p>
          <p
            className="mt-8 font-mono text-xs tracking-wider text-off-white/50"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {edQuote.name} &mdash; {edQuote.title}
          </p>
        </motion.div>
      </section>

      {/* Council Section */}
      <section className="bg-off-white px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p
              className="font-mono text-xs tracking-wider text-cobalt"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {council.label}
            </p>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,4vw,3rem)] leading-[0.85] text-true-black">
              {council.headline1}
              <br />
              <span className="text-cobalt">{council.headline2}</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-grey-3 sm:text-base">
              {council.description}
            </p>
          </motion.div>

          {/* Top row: 4 cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
            {council.members.slice(0, 4).map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="group"
              >
                <div className="relative aspect-square w-full overflow-hidden shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.org} — Tech Futures National Council`}
                    fill
                    className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="mt-3">
                  <p className="font-heading text-base text-true-black sm:text-lg">
                    {member.name}
                  </p>
                  <p
                    className="mt-1 font-mono text-xs tracking-wider text-cobalt"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {member.org.toUpperCase()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom row: 3 cards, centered */}
          <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 lg:mt-6 lg:grid-cols-4 lg:gap-6">
            <div className="hidden lg:block" />
            {council.members.slice(4).map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * (i + 4), duration: 0.6 }}
                className="group"
              >
                <div className="relative aspect-square w-full overflow-hidden shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.org} — Tech Futures National Council`}
                    fill
                    className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="mt-3">
                  <p className="font-heading text-base text-true-black sm:text-lg">
                    {member.name}
                  </p>
                  <p
                    className="mt-1 font-mono text-xs tracking-wider text-cobalt"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {member.org.toUpperCase()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Quote */}
      <section className="bg-charcoal px-6 py-16 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl border-l-4 border-electric-green pl-6 sm:pl-10"
        >
          <p className="text-lg leading-relaxed text-off-white/90 italic sm:text-xl">
            &ldquo;{founderQuote.quote}&rdquo;
          </p>
          <p
            className="mt-6 font-mono text-xs tracking-wider text-electric-green"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {founderQuote.name} &mdash; {founderQuote.title}
          </p>
        </motion.div>
      </section>

      {/* Mission Pillars */}
      <section className="bg-grey-1 px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="font-mono text-xs tracking-wider text-cobalt"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {mission.label}
            </p>
            <h2 className="mt-4 font-heading text-[clamp(1.75rem,4vw,3rem)] leading-[0.85] text-true-black">
              {mission.headline1}
              <br />
              <span className="text-cobalt">{mission.headline2}</span>
            </h2>
          </motion.div>

          <div className="mt-12 space-y-12">
            {mission.pillars.map((pillar, i) => {
              const Icon = MISSION_ICONS[i] ?? MISSION_ICONS[0];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="border-l-2 border-cobalt pl-6"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={28} weight="bold" className="text-cobalt" />
                    <p
                      className="font-mono text-xs tracking-wider text-cobalt"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {pillar.label}
                    </p>
                  </div>
                  <h3 className="mt-3 font-heading text-[clamp(1.5rem,3vw,2.25rem)] leading-[0.9] text-true-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-grey-3">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-true-black/10 bg-off-white px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <a
            href="/"
            className="font-mono text-xs tracking-wider text-true-black/60 transition-colors hover:text-true-black"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {back}
          </a>
          <p
            className="font-mono text-xs tracking-wider text-true-black/60"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            &copy; {new Date().getFullYear()} BEYOND CODE COLLECTIVE
          </p>
        </div>
      </footer>
    </div>
  );
}
