import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Briefcase, Copy, Eye, Mail, MapPin, Megaphone, MessageCircle, Palette, Quote, Workflow as WorkflowIcon } from "lucide-react";
import { BRANDS, JOBS, m, QUOTES, SERVICES, STACK } from "../data";
import { EASE, GlowCard, Kicker, Reveal, SectionHead } from "./ui";

export function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div aria-label="Brands I've worked with" className="marquee-wrap overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="marquee flex w-max gap-14">
        {row.map((b, i) => (
          <li key={i} aria-hidden={i >= BRANDS.length} className="flex items-center gap-4 text-lg font-medium whitespace-nowrap text-faint">
            <span className="em text-2xl text-accent-ink" aria-hidden="true">✦</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SERVICE_ICONS = [WorkflowIcon, Megaphone, Briefcase];

export function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Services" title={<>Three ways <span className="em text-accent-ink">I can help.</span></>} />
        <div className="grid gap-4 md:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[i];
            return (
              <Reveal key={s.t} delay={i * 0.08} className="h-full">
                <GlowCard className="h-full" faceClass="p-7">
                  <motion.span
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface-2 text-accent-ink"
                  >
                    <Icon size={22} aria-hidden="true" />
                  </motion.span>
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">{s.t}</h3>
                  <p className="mt-3 text-mute">{s.d}</p>
                  <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 text-[15px]">
                    {s.l.map((x) => (
                      <li key={x} className="flex items-center gap-3">
                        <span className="h-1 w-1 rounded-full bg-accent-ink" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-semibold">
            <Palette size={20} className="text-accent-ink" aria-hidden="true" /> Tools I use every day
          </h3>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map(([h, tools], i) => (
            <motion.div
              key={h}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className={`bg-bg p-6 ${i === STACK.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{h}</h4>
              <ul className="flex flex-wrap gap-1.5">
                {tools.map((t) => (
                  <li key={t} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-sm transition-colors hover:border-accent hover:text-accent-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          <div className="hidden bg-bg lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Kicker>Experience</Kicker>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Seven years of <span className="em text-accent-ink">keeping things running.</span>
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-mute">
              From hotel admin and multimedia work to remote marketing and executive support for agencies, real estate teams and business owners.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="relative overflow-hidden rounded-3xl border border-line">
              <img src={m("about")} alt="Isagani working on a laptop" loading="lazy" width={800} height={1000} className="aspect-[5/4] w-full object-cover object-[50%_30%] lg:aspect-[4/3]" />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2">
              {[["2+ yrs", "Executive / Operations VA"], ["1+ yr", "Digital Marketing VA"], ["BSIT", "Information Technology"], ["NC II", "Networking certified"]].map(([b, s]) => (
                <div key={s} className="rounded-2xl border border-line bg-surface p-4">
                  <dt className="text-xl font-semibold text-accent-ink">{b}</dt>
                  <dd className="m-0 text-sm text-mute">{s}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ol ref={ref} className="relative grid gap-5 pl-10">
          <span className="absolute top-2 bottom-2 left-[11px] w-px bg-line" aria-hidden="true" />
          <motion.span style={{ scaleY }} className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-accent" aria-hidden="true" />
          {JOBS.map((j, i) => (
            <motion.li
              key={j.role + j.org}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative"
            >
              <span className={`absolute top-7 -left-[35px] h-[13px] w-[13px] rounded-full border-2 bg-bg ${i === 0 ? "border-accent" : "border-line-strong"}`} aria-hidden="true">
                {i === 0 && <span className="blink absolute inset-0.5 rounded-full bg-accent" />}
              </span>
              <GlowCard faceClass="p-6">
                <span className="font-mono text-xs text-accent-ink">{j.when}</span>
                <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em]">{j.role}</h3>
                <p className="text-mute">{j.org}</p>
                <ul className="mt-4 grid gap-2 text-[15px] text-mute">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Feedback() {
  return (
    <section id="feedback" className="px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker="Client feedback" title={<>What clients <span className="em text-accent-ink">said.</span></>} />
        <div className="grid gap-4 md:grid-cols-2">
          {QUOTES.map((q, i) => (
            <Reveal key={q.who} delay={i * 0.1} className={`h-full ${QUOTES.length % 2 === 1 && i === QUOTES.length - 1 ? "md:col-span-2" : ""}`}>
              <GlowCard className="h-full" faceClass="flex flex-col p-8 sm:p-10">
                <Quote size={32} className="text-accent-ink" aria-hidden="true" />
                <blockquote className="mt-6 mb-10 text-2xl leading-snug font-medium tracking-[-0.02em] sm:text-[28px]">“{q.q}”</blockquote>
                <p className="mt-auto border-t border-line pt-5">
                  <b className="block">{q.who}</b>
                  <span className="text-sm text-mute">{q.role}</span>
                </p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32">
      <div
        className="pointer-events-none absolute bottom-[-30%] left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--glow-rgb) / 0.35), transparent)" }}
        aria-hidden="true"
      />
      <Reveal className="mx-auto max-w-4xl text-center">
        <Kicker className="justify-center">Thank you</Kicker>
        <h2 className="mx-auto max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
          Let's build something that <span className="em text-accent-ink">runs itself.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[52ch] text-lg text-mute">
          Thank you for taking the time to look through my work. I'm happy to walk you through any of these builds in detail.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-bg">Back to my work</a>
          <a href="#websites" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-medium text-ink hover:bg-surface-2">See live sites</a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-faint">
        <span>© 2019 Isagani. All rights reserved.</span>
        <span className="font-mono text-xs">GHL Specialist · Digital Marketing · Executive Assistant</span>
      </div>
    </footer>
  );
}
