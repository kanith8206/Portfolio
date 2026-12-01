"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import {
  Award,
  Brain,
  Building2,
  CodeXml,
  Cpu,
  Database,
  GitBranch,
  GraduationCap,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { heroIntro, profile } from "@/data/profile";
import LightTunnel from "@/components/reactbits/LightTunnel";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useRouter } from "@/hooks/use-hash-router";
import { INTRO_DONE_EVENT } from "./SignatureLoader";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { navigateToSection } = useRouter();
  const reduce = useReducedMotion();
  const isNarrow = useMediaQuery("(max-width: 640px)");

  /*
   * Light tunnel — blooms down the tunnel only after the signature
   * entry has lifted away (it listens for the intro-done broadcast, so
   * on repeat visits within the session it appears immediately).
   */
  const [tunnelOn, setTunnelOn] = useState(false);
  useEffect(() => {
    const onIntroDone = () => setTunnelOn(true);
    window.addEventListener(INTRO_DONE_EVENT, onIntroDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onIntroDone);
  }, []);

  // Subtle parallax for the orbit graphic
  const px = useSpring(0, { stiffness: 60, damping: 18 });
  const py = useSpring(0, { stiffness: 60, damping: 18 });

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    px.set(x * 22);
    py.set(y * 18);
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      onMouseMove={onMouseMove}
      className="relative overflow-hidden bg-[#050505]"
    >
      {/* Ambient glows — monochrome, kept whisper-quiet behind the tunnel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-white/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-8%] h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-[120px]"
      />

      {/* Light tunnel — white fiber-optic light racing through a black
          void; blooms after the signature entry (black-and-white theme) */}
      {tunnelOn && !reduce && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0"
        >
          <LightTunnel
            cableColor="#f5f5f4"
            pulseColor="#ffffff"
            tunnelColor="#ffffff"
            tunnelOpacity={0.2}
            speed={0.55}
            pulseSpeed={1.3}
            pulseDensity={0.5}
            pulseLength={0.32}
            cableCount={isNarrow ? 44 : 64}
            thickness={isNarrow ? 0.8 : 1}
            waviness={0.55}
            sway={0.45}
            bend={0.35}
            focusOffset={[-0.09, 0.06]}
            fadeNear={isNarrow ? 0.85 : 0.78}
            opacity={isNarrow ? 0.5 : 0.8}
            brightness={1.2}
            mouseStrength={0.7}
            glow={0.12}
            grain={0.06}
            fade={0.12}
          />
        </motion.div>
      )}

      {/* Let the tunnel dissolve into black before the light section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#050505]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-16 pt-32 sm:px-6 md:pt-36 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-44 lg:px-8">
        {/* ---------- Left: copy ---------- */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pl-2 pr-4 shadow-sm backdrop-blur"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium tracking-wide text-white/85">
              {profile.fullName} · {profile.role}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: easeOut }}
            className="mt-6 font-display text-[2.6rem] font-bold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.9rem]"
          >
            Building{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="bg-gradient-to-r from-white via-stone-200 to-stone-400 bg-clip-text text-transparent">
                Intelligent
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 220 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 9 C 40 3, 80 11, 118 6 S 190 4, 217 8"
                  stroke="#e7e5e4"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            <span className="whitespace-nowrap">Solutions</span>{" "}
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute -left-2 -right-2 top-1/2 h-[62%] -translate-y-[18%] -rotate-1 rounded-sm bg-white"
              />
              <span className="relative" style={{ color: "#0a0a0a" }}>
                Through
              </span>
            </span>{" "}
            Technology.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: easeOut }}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-400 md:text-lg"
          >
            {heroIntro}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: easeOut }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => navigateToSection("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-950 shadow-[0_10px_30px_-12px_rgba(255,255,255,0.35)] transition-all hover:-translate-y-0.5 hover:bg-stone-200 hover:shadow-[0_14px_34px_-12px_rgba(255,255,255,0.45)]"
            >
              View My Projects
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </button>
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
            >
              Download Resume
            </a>
            <button
              type="button"
              onClick={() => navigateToSection("contact")}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-stone-400 transition-colors hover:text-white"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Editorial meta strip */}
          <motion.dl
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: easeOut }}
            className="mt-10 grid max-w-xl grid-cols-1 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-3"
          >
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white/70" aria-hidden="true" />
              <div>
                <dt className="sr-only">Degree</dt>
                <dd className="text-[0.82rem] font-semibold leading-snug text-white">
                  B.Tech — CSBS
                </dd>
                <dd className="text-xs text-stone-400">Class of {profile.graduationYear}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white/70" aria-hidden="true" />
              <div>
                <dt className="sr-only">College</dt>
                <dd className="text-[0.82rem] font-semibold leading-snug text-white">
                  V.S.B College of Engineering
                </dd>
                <dd className="text-xs text-stone-400">Computer Science &amp; Business Systems</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-4.5 w-4.5 shrink-0 text-white/70" aria-hidden="true" />
              <div>
                <dt className="sr-only">CGPA</dt>
                <dd className="text-[0.82rem] font-semibold leading-snug text-white">
                  CGPA {profile.cgpa}
                </dd>
                <dd className="text-xs text-stone-400">B.Tech, as of latest semester</dd>
              </div>
            </div>
          </motion.dl>
        </div>

        {/* ---------- Right: orbit graphic ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: easeOut }}
          className="relative mx-auto w-full max-w-[460px] lg:col-span-5"
        >
          <motion.div style={{ x: px, y: py }} className="relative aspect-square">
            {/* Glow */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.08] blur-[70px]"
            />

            {/* Outer ring (slow clockwise rotation) */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-white/25 motion-reduce:animate-none"
            />

            {/* Outer nodes — statically placed on the ring */}
            <div className="absolute inset-0">
              <NodeBadge Icon={Brain} label="AI" className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
              <NodeBadge Icon={CodeXml} label="Dev" className="right-0 top-1/2 translate-x-1/2 -translate-y-1/2" />
              <NodeBadge Icon={Database} label="Data" className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
              <NodeBadge Icon={Cpu} label="Systems" className="left-0 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>

            {/* Inner ring (counter rotation) */}
            <div
              aria-hidden="true"
              className="animate-orbit-reverse absolute inset-[18%] rounded-full border border-white/10 motion-reduce:animate-none"
            />

            {/* Inner nodes */}
            <div className="absolute inset-[18%]">
              <NodeBadge Icon={GitBranch} label="Git" small className="left-[6%] top-[30%]" />
              <NodeBadge Icon={Sparkles} label="Ideas" small className="right-[2%] top-[58%]" />
              <NodeBadge Icon={Workflow} label="Flow" small className="bottom-[2%] left-[40%]" />
            </div>

            {/* Center card — portrait */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span
                aria-hidden="true"
                className="animate-pulse-ring absolute inset-0 rounded-3xl border-2 border-white/40 motion-reduce:animate-none"
              />
              <div className="relative h-36 w-36 overflow-hidden rounded-3xl border border-white/25 bg-stone-950 shadow-[0_24px_60px_-24px_rgba(255,255,255,0.18)] sm:h-40 sm:w-40">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.fullName}`}
                  width={684}
                  height={800}
                  className="h-full w-full object-cover object-[center_28%]"
                />
              </div>
            </div>

            {/* Floating chips */}
            <div className="animate-float-soft absolute -left-2 top-[16%] rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md motion-reduce:animate-none">
              Python
            </div>
            <div
              className="animate-float-soft absolute -right-3 top-[38%] rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md motion-reduce:animate-none"
              style={{ animationDelay: "1.4s" }}
            >
              Machine Learning
            </div>
            <div
              className="animate-float-soft absolute bottom-[14%] left-[8%] rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md motion-reduce:animate-none"
              style={{ animationDelay: "2.6s" }}
            >
              React
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-white/70" />
        </div>
      </motion.div>
    </section>
  );
}

function NodeBadge({
  Icon,
  label,
  className,
  small = false,
}: {
  Icon: LucideIcon;
  label: string;
  className: string;
  small?: boolean;
}) {
  return (
    <span
      className={`absolute flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] backdrop-blur-sm ${
        small ? "h-10 w-10 rounded-xl" : "h-12 w-12"
      } ${className}`}
      title={label}
    >
      <Icon
        className={`${small ? "h-4 w-4" : "h-5 w-5"} text-white/85`}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
