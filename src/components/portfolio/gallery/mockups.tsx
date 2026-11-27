"use client";

/**
 * Six illustrative UI mockups for the Smart Rescue Coordination Platform
 * gallery. Every screen is designed from the repository's documented
 * features, application routes (/citizen, /rescue, /admin, /silent-rescue)
 * and sample data (the README's own API example) — but they are clearly
 * illustrative designs, not screenshots of a deployed application.
 *
 * Each mockup renders on a fixed-size design canvas (see mockup-kit.tsx)
 * and is scaled as a single unit, like an image.
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  Ambulance,
  Bell,
  BellRing,
  Check,
  Clock,
  EyeOff,
  Fingerprint,
  Flame,
  HeartPulse,
  History,
  Home,
  Layers,
  LayoutGrid,
  LifeBuoy,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  Mic,
  Minus,
  Navigation,
  Plus,
  Radio,
  Settings,
  ShieldCheck,
  Siren,
  Stethoscope,
  Timer,
  User,
  UserPlus,
  Users,
  VolumeX,
  Waves,
  Zap,
} from "lucide-react";
import type { ReactElement } from "react";
import { BrowserFrame, MockLogo, PhoneFrame, ScaledCanvas, SR_DESIGN, type SrFrame } from "./mockup-kit";

/* ---------- shared mockup atoms ---------- */

const PANEL = "rounded-xl border border-white/10 bg-white/[0.045]";

function LiveDot({ className = "bg-red-400" }: { className?: string }) {
  return (
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${className}`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${className}`} />
    </span>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">{children}</p>
  );
}

/** Expanding pulse ring for emergency markers (reduced-motion aware). */
function PulseRing({ size }: { size: number }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.span
      aria-hidden="true"
      className="absolute rounded-full border-2 border-[#ef4444]/50"
      style={{ width: size, height: size, left: `calc(50% - ${size / 2}px)`, top: `calc(50% - ${size / 2}px)` }}
      animate={{ scale: [1, 1.55], opacity: [0.75, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

/* ---------- 1. Citizen Emergency Dashboard (mobile) ---------- */

function CitizenDashboardMockup() {
  const categories = [
    { icon: HeartPulse, label: "Injured", tone: "text-[#f87171]" },
    { icon: LifeBuoy, label: "Trapped", tone: "text-amber-300" },
    { icon: Stethoscope, label: "Medical", tone: "text-cyan-300" },
    { icon: Waves, label: "Flood", tone: "text-blue-300" },
    { icon: Flame, label: "Fire", tone: "text-orange-300" },
  ];
  const actions = [
    { icon: Mic, label: "Voice msg" },
    { icon: BellRing, label: "Beacon" },
    { icon: MessageSquare, label: "Rescue chat" },
  ];
  const nav = [
    { icon: Home, label: "Home", active: true },
    { icon: Siren, label: "Alerts", active: false },
    { icon: MapIcon, label: "Map", active: false },
    { icon: User, label: "Profile", active: false },
  ];
  return (
    <PhoneFrame>
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-400/30 bg-red-500/15">
              <Siren className="h-4 w-4 text-[#f87171]" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[16px] font-bold leading-tight text-white">Smart Rescue</p>
              <p className="text-[10px] text-slate-400">Citizen dashboard · /citizen</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            SAFE
          </span>
        </div>

        {/* GPS location card */}
        <div className={`mx-4 mt-3 p-3 ${PANEL}`}>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#f87171]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <LiveDot className="bg-cyan-400" />
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                  GPS location · live
                </p>
              </div>
              <p className="mt-0.5 truncate text-[13px] font-semibold text-slate-100">12.9716° N, 77.5946° E</p>
            </div>
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-slate-400">±8 m</span>
          </div>
          <p className="mt-1.5 text-[10px] text-slate-400">
            Safety status: normal — sharing live location with responders
          </p>
        </div>

        {/* SOS button */}
        <div className="relative mt-5 flex items-center justify-center">
          <span className="absolute h-[248px] w-[248px] rounded-full border border-red-500/10" aria-hidden="true" />
          <span className="absolute h-[208px] w-[208px] rounded-full border border-red-500/15" aria-hidden="true" />
          <span className="relative flex h-[176px] w-[176px] items-center justify-center rounded-full">
            <PulseRing size={176} />
            <span className="flex h-[156px] w-[156px] flex-col items-center justify-center gap-1 rounded-full border-4 border-red-400/30 bg-gradient-to-br from-[#ef4444] to-[#b91c1c] shadow-[0_18px_50px_-12px_rgba(239,68,68,0.6)]">
              <Siren className="h-8 w-8 text-white" aria-hidden="true" />
              <span className="font-display text-[19px] font-extrabold tracking-wide text-white">TAP FOR SOS</span>
              <span className="text-[10px] text-red-100/75">One-tap emergency alert</span>
            </span>
          </span>
        </div>

        {/* Emergency categories (from the repo: Injured, Trapped, Medical, Flood, Fire) */}
        <div className="px-4 pt-5">
          <SectionLabel>Emergency type</SectionLabel>
          <div className="mt-2 flex flex-wrap gap-2">
            {categories.map(({ icon: Icon, label, tone }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.045] px-3 py-2 text-[11.5px] font-medium text-slate-200"
              >
                <Icon className={`h-3.5 w-3.5 ${tone}`} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-4 grid grid-cols-3 gap-2 px-4">
          {actions.map(({ icon: Icon, label }) => (
            <div key={label} className={`${PANEL} flex flex-col items-center gap-1 rounded-lg py-2.5`}>
              <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span className="text-[10px] text-slate-300">{label}</span>
            </div>
          ))}
        </div>

        <div className="min-h-2 flex-1" />

        {/* Bottom navigation */}
        <div className="grid h-[58px] shrink-0 grid-cols-4 border-t border-white/10 bg-white/[0.03] px-4">
          {nav.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex flex-col items-center justify-center gap-1 ${active ? "text-[#f87171]" : "text-slate-500"}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="text-[9.5px] font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ---------- desktop app shell (rescue / admin / map) ---------- */

function DesktopSidebar({
  tone,
  active,
  items,
}: {
  tone: "red" | "blue";
  active: string;
  items: { icon: typeof Home; label: string }[];
}) {
  const activeCls =
    tone === "red"
      ? "border-red-400/25 bg-red-500/10 text-red-300"
      : "border-blue-400/25 bg-blue-500/10 text-blue-300";
  return (
    <div className="flex w-[208px] shrink-0 flex-col border-r border-white/10 bg-[#0c1424] px-4 py-5">
      <div className="flex items-center gap-2.5">
        <MockLogo tone={tone} />
        <div>
          <p className="font-display text-[15px] font-bold leading-tight text-white">Smart Rescue</p>
          <p className="text-[10px] text-slate-400">Coordination Platform</p>
        </div>
      </div>
      <div className="mt-7 space-y-1.5">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-[12.5px] ${
              label === active ? `font-semibold ${activeCls}` : "border-transparent text-slate-400"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {label}
          </div>
        ))}
      </div>
      <div className={`mt-auto p-3 ${PANEL}`}>
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/80 font-display text-[11px] font-bold text-white">
            RC
          </span>
          <div>
            <p className="text-[11.5px] font-semibold text-slate-200">Response coordinator</p>
            <p className="flex items-center gap-1 text-[10px] text-emerald-300">
              <LiveDot className="bg-emerald-400" /> On duty
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeverityChip({ level }: { level: "Critical" | "High" | "Medium" }) {
  const cls =
    level === "Critical"
      ? "border-red-400/30 bg-red-500/15 text-red-300"
      : level === "High"
        ? "border-amber-400/30 bg-amber-500/15 text-amber-300"
        : "border-blue-400/30 bg-blue-500/15 text-blue-300";
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cls}`}>
      {level}
    </span>
  );
}

/* ---------- 2. Rescue Team Dashboard (desktop app body) ---------- */

function RescueDashboardBody() {
  const alerts = [
    {
      id: "#SR-1042",
      type: "Flood · Trapped",
      level: "Critical" as const,
      area: "Koramangala 5th Block · 1.2 km",
      time: "2 min ago",
      message: "\u201CImmediate assistance needed!\u201D",
      dispatched: null,
    },
    {
      id: "#SR-1041",
      type: "Medical",
      level: "High" as const,
      area: "Indiranagar · 2.8 km",
      time: "6 min ago",
      message: "\u201CElderly citizen injured — first aid required.\u201D",
      dispatched: "Unit Alpha · en route",
    },
    {
      id: "#SR-1039",
      type: "Fire",
      level: "Critical" as const,
      area: "HSR Layout Sector 2 · 3.4 km",
      time: "9 min ago",
      message: "\u201CSmoke spreading in ground floor.\u201D",
      dispatched: null,
    },
    {
      id: "#SR-1037",
      type: "Flood",
      level: "Medium" as const,
      area: "BTM Layout · 4.1 km",
      time: "14 min ago",
      message: "\u201CWater level rising near the gate.\u201D",
      dispatched: "Unit Charlie · on scene",
    },
  ];
  return (
    <div className="flex h-full">
      <DesktopSidebar
        tone="red"
        active="Live Queue"
        items={[
          { icon: LayoutGrid, label: "Live Queue" },
          { icon: MapIcon, label: "Live Map" },
          { icon: Users, label: "Teams" },
          { icon: History, label: "History" },
          { icon: Settings, label: "Settings" },
        ]}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-[16px] font-bold text-white">Live Emergency Queue</h3>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-red-300">
              <LiveDot /> LIVE
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-[10.5px] font-medium text-cyan-300">
              <Radio className="h-3 w-3" aria-hidden="true" /> Socket.IO · connected
            </span>
            <Bell className="h-4 w-4 text-slate-500" aria-hidden="true" />
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Queue */}
          <div className="min-w-0 flex-1 space-y-3 overflow-hidden px-5 py-4">
            {alerts.map((a) => (
              <div key={a.id} className={`relative p-3.5 pl-4.5 ${PANEL}`}>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-2.5 left-0 top-2.5 w-[3px] rounded-full ${
                    a.level === "Critical" ? "bg-[#ef4444]" : a.level === "High" ? "bg-amber-400" : "bg-blue-500"
                  }`}
                />
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-[13.5px] font-bold text-white">{a.id}</span>
                  <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10.5px] text-slate-300">{a.type}</span>
                  <span className="ml-auto">
                    <SeverityChip level={a.level} />
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-4 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {a.area}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {a.time}
                  </span>
                </div>
                <p className="mt-1 text-[11px] italic text-slate-400">{a.message}</p>
                <div className="mt-2.5 flex items-center gap-2">
                  {a.dispatched ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {a.dispatched}
                    </span>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white">
                        <UserPlus className="h-3.5 w-3.5" aria-hidden="true" /> Assign unit
                      </span>
                      <span className="rounded-md border border-white/15 px-3 py-1.5 text-[11px] text-slate-300">Details</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right rail */}
          <div className="flex w-[300px] shrink-0 flex-col gap-4 border-l border-white/10 bg-[#0c1424]/70 px-4 py-4">
            <div>
              <SectionLabel>Responder assignment</SectionLabel>
              <div className="mt-2.5 space-y-2">
                {[
                  { name: "Unit Alpha · Ambulance", status: "En route to #SR-1041 · ETA 4 min", dot: "bg-blue-400" },
                  { name: "Unit Bravo · Rescue 2", status: "En route to #SR-1042 · ETA 7 min", dot: "bg-blue-400" },
                  { name: "Unit Charlie · Rescue 1", status: "On scene · #SR-1037", dot: "bg-emerald-400" },
                  { name: "Unit Delta · Medical", status: "Standing by", dot: "bg-slate-500" },
                ].map((u) => (
                  <div key={u.name} className="flex items-start gap-2.5 rounded-lg bg-white/[0.03] px-2.5 py-2">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${u.dot}`} aria-hidden="true" />
                    <div>
                      <p className="text-[11.5px] font-semibold text-slate-200">{u.name}</p>
                      <p className="text-[10.5px] text-slate-400">{u.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionLabel>Rescue status — #SR-1042</SectionLabel>
              <div className="relative mt-2.5 space-y-2.5 pl-1">
                <span className="absolute bottom-2 left-[8px] top-2 w-px bg-white/10" aria-hidden="true" />
                {[
                  { label: "Reported", time: "09:41", done: true },
                  { label: "Dispatched", time: "09:43", done: true },
                  { label: "En route", time: "now", current: true },
                  { label: "On scene", time: "—" },
                  { label: "Resolved", time: "—" },
                ].map((s) => (
                  <div key={s.label} className="relative flex items-center gap-2.5">
                    <span
                      className={`z-10 flex h-[17px] w-[17px] items-center justify-center rounded-full border text-[9px] ${
                        s.done
                          ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300"
                          : s.current
                            ? "border-blue-400/40 bg-blue-500/25 text-blue-200"
                            : "border-white/15 bg-[#0c1424] text-slate-500"
                      }`}
                    >
                      {s.done ? (
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : s.current ? (
                        <Ambulance className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : null}
                    </span>
                    <span
                      className={`text-[11px] ${s.current ? "font-semibold text-blue-200" : s.done ? "text-slate-300" : "text-slate-500"}`}
                    >
                      {s.label}
                    </span>
                    <span className="ml-auto text-[9.5px] text-slate-500">{s.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-auto grid grid-cols-3 gap-2">
              {[
                { value: "6", label: "Active", tone: "text-[#f87171]" },
                { value: "4", label: "Dispatched", tone: "text-blue-300" },
                { value: "12", label: "Resolved", tone: "text-emerald-300" },
              ].map((s) => (
                <div key={s.label} className={`${PANEL} p-2.5 text-center`}>
                  <p className={`font-display text-[18px] font-bold ${s.tone}`}>{s.value}</p>
                  <p className="text-[9.5px] text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Admin Dashboard (desktop app body) ---------- */

function AdminDashboardBody() {
  const kpis = [
    { icon: Siren, label: "Active emergencies", value: "6", sub: "3 critical", tone: "text-[#f87171]", chip: "bg-red-500/15 text-red-300 border-red-400/30" },
    { icon: ShieldCheck, label: "Rescues completed", value: "128", sub: "+12% vs yesterday", tone: "text-emerald-300", chip: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30" },
    { icon: Timer, label: "Avg response time", value: "4m 32s", sub: "-38s vs yesterday", tone: "text-blue-300", chip: "bg-blue-500/15 text-blue-300 border-blue-400/30" },
    { icon: Users, label: "Rescue teams", value: "14", sub: "11 on duty", tone: "text-violet-300", chip: "bg-violet-500/15 text-violet-300 border-violet-400/30" },
  ];
  const monitored = [
    { id: "#SR-1042", meta: "Flood · Koramangala", level: "Critical" as const, time: "2m" },
    { id: "#SR-1041", meta: "Medical · Indiranagar", level: "High" as const, time: "6m" },
    { id: "#SR-1039", meta: "Fire · HSR Layout", level: "Critical" as const, time: "9m" },
    { id: "#SR-1037", meta: "Flood · BTM Layout", level: "Medium" as const, time: "14m" },
  ];
  const byType = [
    { label: "Flood", pct: "38%", w: "w-[76%]", tone: "bg-blue-500" },
    { label: "Medical", pct: "24%", w: "w-[48%]", tone: "bg-[#ef4444]" },
    { label: "Fire", pct: "18%", w: "w-[36%]", tone: "bg-orange-500" },
    { label: "Trapped", pct: "12%", w: "w-[24%]", tone: "bg-amber-500" },
    { label: "Injured", pct: "8%", w: "w-[16%]", tone: "bg-cyan-500" },
  ];
  return (
    <div className="flex h-full">
      <DesktopSidebar
        tone="blue"
        active="Overview"
        items={[
          { icon: LayoutGrid, label: "Overview" },
          { icon: Flame, label: "Heatmap" },
          { icon: Users, label: "Teams" },
          { icon: History, label: "Reports" },
          { icon: Settings, label: "Settings" },
        ]}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-white/10 px-5">
          <h3 className="font-display text-[16px] font-bold text-white">Emergency Analytics</h3>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10.5px] text-slate-300">
              <Clock className="h-3 w-3" aria-hidden="true" /> Last 24 hours
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-red-300">
              <LiveDot /> LIVE
            </span>
          </div>
        </div>

        <div className="min-h-0 flex-1 px-5 pb-5 pt-4">
          {/* KPI tiles */}
          <div className="grid grid-cols-4 gap-3">
            {kpis.map(({ icon: Icon, label, value, sub, tone, chip }) => (
              <div key={label} className={`${PANEL} p-3.5`}>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-slate-400">{label}</p>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-md border ${chip}`}>
                    <Icon className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
                <p className={`mt-1.5 font-display text-[24px] font-bold leading-none ${tone}`}>{value}</p>
                <p className="mt-1.5 text-[10px] text-slate-500">{sub}</p>
              </div>
            ))}
          </div>

          {/* Heatmap + incident monitoring */}
          <div className="mt-3 grid grid-cols-[1fr_340px] gap-3">
            <div className={`${PANEL} p-3.5`}>
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-semibold text-slate-200">Incident heatmap</p>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-24 rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-[#ef4444]" aria-hidden="true" />
                  <span className="text-[10px] text-slate-500">Low → Critical</span>
                </div>
              </div>
              <div className="relative mt-2.5 h-[206px] overflow-hidden rounded-lg border border-white/[0.07] bg-[#0b1526]">
                {/* street grid */}
                {[18, 38, 58, 78].map((t) => (
                  <span key={`h${t}`} className="absolute left-0 right-0 h-px bg-white/[0.06]" style={{ top: `${t}%` }} aria-hidden="true" />
                ))}
                {[14, 32, 52, 72, 88].map((l) => (
                  <span key={`v${l}`} className="absolute bottom-0 top-0 w-px bg-white/[0.06]" style={{ left: `${l}%` }} aria-hidden="true" />
                ))}
                {/* blocks */}
                {[
                  ["12%", "8%", 70, 44],
                  ["40%", "22%", 58, 38],
                  ["62%", "44%", 80, 40],
                  ["22%", "60%", 64, 36],
                ].map(([l, t, w, h], i) => (
                  <span
                    key={i}
                    className="absolute rounded bg-white/[0.03]"
                    style={{ left: l, top: t, width: w, height: h }}
                    aria-hidden="true"
                  />
                ))}
                {/* heat blobs */}
                <span className="absolute h-[180px] w-[180px] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.5)_0%,transparent_70%)]" style={{ left: "58%", top: "30%" }} aria-hidden="true" />
                <span className="absolute h-[120px] w-[120px] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.45)_0%,transparent_70%)]" style={{ left: "72%", top: "52%" }} aria-hidden="true" />
                <span className="absolute h-[140px] w-[140px] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.4)_0%,transparent_70%)]" style={{ left: "34%", top: "55%" }} aria-hidden="true" />
                <span className="absolute h-[110px] w-[110px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35)_0%,transparent_70%)]" style={{ left: "18%", top: "22%" }} aria-hidden="true" />
                <span className="absolute h-[100px] w-[100px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)]" style={{ left: "82%", top: "12%" }} aria-hidden="true" />
                {/* pins */}
                <MapPin className="absolute h-4 w-4 text-[#ef4444] drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]" style={{ left: "66%", top: "40%" }} aria-hidden="true" />
                <MapPin className="absolute h-4 w-4 text-amber-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]" style={{ left: "42%", top: "64%" }} aria-hidden="true" />
                <span className="absolute bottom-2.5 left-2.5 rounded-md border border-white/10 bg-[#0d1526]/90 px-2.5 py-1.5 text-[10px] text-slate-400">
                  Incident density by location
                </span>
              </div>
            </div>

            <div className={`${PANEL} flex flex-col p-3.5`}>
              <div className="flex items-center gap-2">
                <p className="text-[13px] font-semibold text-slate-200">Incident monitoring</p>
                <LiveDot className="bg-cyan-400" />
              </div>
              <div className="mt-2.5 space-y-2">
                {monitored.map((m) => (
                  <div key={m.id} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-2">
                    <div>
                      <p className="text-[11.5px] font-semibold text-slate-200">{m.id}</p>
                      <p className="text-[10px] text-slate-400">{m.meta}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <SeverityChip level={m.level} />
                      <span className="w-6 text-right text-[10px] text-slate-500">{m.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 text-[10.5px] text-slate-400">
                <Layers className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                Rescue teams &amp; assignments managed from this panel
              </div>
            </div>
          </div>

          {/* Volume chart + incidents by type */}
          <div className="mt-3 grid grid-cols-[1fr_340px] gap-3">
            <div className={`${PANEL} p-3.5`}>
              <p className="text-[13px] font-semibold text-slate-200">Alert volume — last 24 hours</p>
              <svg viewBox="0 0 600 110" preserveAspectRatio="none" className="mt-2 h-[82px] w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="sr-admin-volume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,95 L50,88 L100,92 L150,70 L200,78 L250,52 L300,60 L350,40 L400,48 L450,30 L500,38 L550,20 L600,26 L600,110 L0,110 Z"
                  fill="url(#sr-admin-volume)"
                />
                <path
                  d="M0,95 L50,88 L100,92 L150,70 L200,78 L250,52 L300,60 L350,40 L400,48 L450,30 L500,38 L550,20 L600,26"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="mt-1 flex justify-between text-[9px] text-slate-500">
                {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className={`${PANEL} p-3.5`}>
              <p className="text-[13px] font-semibold text-slate-200">Incidents by type</p>
              <div className="mt-2.5 space-y-2">
                {byType.map((b) => (
                  <div key={b.label}>
                    <div className="flex items-center justify-between text-[10.5px] text-slate-400">
                      <span>{b.label}</span>
                      <span>{b.pct}</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-white/[0.07]">
                      <div className={`h-1.5 rounded-full ${b.tone} ${b.w}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. Live GPS Tracking (desktop app body) ---------- */

function GpsTrackingBody() {
  return (
    <div className="flex h-full">
      <DesktopSidebar
        tone="red"
        active="Live Map"
        items={[
          { icon: LayoutGrid, label: "Live Queue" },
          { icon: MapIcon, label: "Live Map" },
          { icon: Users, label: "Teams" },
          { icon: History, label: "History" },
          { icon: Settings, label: "Settings" },
        ]}
      />
      <div className="relative min-w-0 flex-1 overflow-hidden bg-[#0b1526]">
        {/* street grid */}
        {[12, 30, 48, 66, 84].map((t) => (
          <span key={`h${t}`} className="absolute left-0 right-0 h-[2px] bg-white/[0.05]" style={{ top: `${t}%` }} aria-hidden="true" />
        ))}
        {[10, 26, 44, 64, 82].map((l) => (
          <span key={`v${l}`} className="absolute bottom-0 top-0 w-[2px] bg-white/[0.05]" style={{ left: `${l}%` }} aria-hidden="true" />
        ))}
        <span className="absolute left-[-10%] top-1/2 h-[3px] w-[130%] -rotate-[9deg] bg-white/[0.045]" aria-hidden="true" />
        {/* blocks */}
        {[
          ["14%", "16%", 90, 56],
          ["50%", "8%", 74, 48],
          ["70%", "30%", 96, 58],
          ["30%", "54%", 84, 52],
          ["56%", "70%", 110, 44],
          ["12%", "72%", 72, 46],
        ].map(([l, t, w, h], i) => (
          <span
            key={i}
            className="absolute rounded-md bg-white/[0.03]"
            style={{ left: l, top: t, width: w, height: h }}
            aria-hidden="true"
          />
        ))}
        {/* safe zone */}
        <div className="absolute left-[13%] top-[10%] flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-emerald-400/40 bg-emerald-400/5">
          <span className="text-[10px] font-medium text-emerald-300">Safe zone</span>
        </div>
        {/* routes */}
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M 470 400 C 560 380, 620 340, 745 292" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="7 7" opacity="0.55" />
          <path d="M 860 470 C 800 420, 760 380, 745 292" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="7 7" opacity="0.4" />
        </svg>
        {/* emergency pins */}
        <div className="absolute" style={{ left: "58%", top: "34%" }}>
          <div className="relative flex items-center justify-center">
            <PulseRing size={64} />
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ef4444] shadow-[0_0_24px_rgba(239,68,68,0.55)] ring-4 ring-red-500/25">
              <Siren className="h-4 w-4 text-white" aria-hidden="true" />
            </span>
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#0d1526]/95 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
              #SR-1042
            </span>
          </div>
        </div>
        <div className="absolute" style={{ left: "27%", top: "62%" }}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ef4444] shadow-[0_0_20px_rgba(239,68,68,0.45)] ring-4 ring-red-500/20">
            <Siren className="h-3.5 w-3.5 text-white" aria-hidden="true" />
          </span>
        </div>
        {/* rescue unit markers */}
        {[
          { left: "40%", top: "50%", label: "A-1" },
          { left: "72%", top: "62%", label: "B-2" },
          { left: "22%", top: "30%", label: "C-1" },
        ].map((u) => (
          <div key={u.label} className="absolute" style={{ left: u.left, top: u.top }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shadow-[0_0_18px_rgba(37,99,235,0.5)] ring-2 ring-blue-400/30">
              <Ambulance className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[9px] font-semibold text-blue-300">{u.label}</span>
          </div>
        ))}
        {/* live tracking panel */}
        <div className="absolute right-4 top-4 w-[300px] rounded-2xl border border-white/10 bg-[#0d1526]/95 p-3.5 backdrop-blur">
          <div className="flex items-center gap-2">
            <Navigation className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <p className="text-[13px] font-semibold text-slate-200">Live tracking</p>
            <LiveDot className="bg-emerald-400" />
          </div>
          {[
            { id: "#SR-1042 · Flood", unit: "Unit Alpha", eta: "1.2 km away · ETA 4 min", pct: "w-[70%]" },
            { id: "#SR-1041 · Medical", unit: "Unit Bravo", eta: "3.4 km away · ETA 9 min", pct: "w-[35%]" },
          ].map((t) => (
            <div key={t.id} className="mt-2.5 rounded-lg bg-white/[0.04] p-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-semibold text-slate-200">{t.id}</p>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-300">{t.unit}</span>
              </div>
              <p className="mt-1 text-[10.5px] text-slate-400">{t.eta}</p>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
                <div className={`h-1.5 rounded-full bg-blue-500 ${t.pct}`} />
              </div>
            </div>
          ))}
        </div>
        {/* map controls */}
        <div className="absolute right-4 top-[192px] flex flex-col gap-1.5">
          {[Plus, Minus, Layers].map((Icon, i) => (
            <span
              key={i}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0d1526]/95 text-slate-300"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          ))}
        </div>
        {/* legend + gps chip */}
        <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-xl border border-white/10 bg-[#0d1526]/95 px-3.5 py-2.5 backdrop-blur">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#ef4444]" aria-hidden="true" /> Emergency
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" /> Rescue unit
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" /> Safe zone
          </span>
          <span className="inline-flex items-center gap-1.5 border-l border-white/10 pl-4 text-[10.5px] text-cyan-300">
            <Navigation className="h-3 w-3" aria-hidden="true" /> GPS ±8 m · 2 s ago
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 5. Silent Rescue Mode (mobile) ---------- */

function SilentModeMockup() {
  return (
    <PhoneFrame>
      <div className="flex min-h-0 flex-1 flex-col bg-[#05080f]">
        <div className="flex items-center justify-between px-4 pt-1">
          <div className="flex items-center gap-2">
            <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <p className="text-[12.5px] font-semibold text-slate-300">Silent Rescue Mode</p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-slate-500">
            STEALTH
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
          {/* Long-press activation ring */}
          <div className="relative h-[196px] w-[196px]">
            <svg viewBox="0 0 196 196" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="98" cy="98" r="88" fill="none" stroke="#1e293b" strokeWidth="3" />
              <circle
                cx="98"
                cy="98"
                r="88"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="388 553"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
              <Fingerprint className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.22em] text-slate-300">LONG PRESS</p>
              <p className="text-[10px] text-slate-500">to activate</p>
            </div>
          </div>
          <p className="mt-5 max-w-[250px] text-[11px] leading-relaxed text-slate-500">
            Hold for 2 seconds to send a silent distress alert to the nearest rescue team
          </p>

          <div className="mt-7 w-full max-w-[250px] space-y-2.5 text-left">
            {[
              { icon: EyeOff, text: "Screen stays dim — no flash" },
              { icon: VolumeX, text: "No sound · no vibration pattern" },
              { icon: Clock, text: "Alert routed to nearest team" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5">
                <Icon className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                <span className="text-[10.5px] text-slate-400">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 px-5 pb-6">
          <div className="rounded-full border border-white/10 bg-white/[0.04] py-2 text-center text-[10px] text-slate-400">
            Triple-tap anywhere to cancel
          </div>
          <div className="flex items-center justify-center gap-5 text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <LiveDot className="bg-cyan-400" /> GPS armed
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <LiveDot className="bg-amber-400" /> Silent alert ready
            </span>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ---------- 6. Multilingual Support (mobile) ---------- */

function MultilingualMockup() {
  const languages = [
    { native: "English", english: "English", code: "en", selected: false },
    { native: "தமிழ்", english: "Tamil", code: "ta", selected: true },
    { native: "हिन्दी", english: "Hindi", code: "hi", selected: false },
    { native: "తెలుగు", english: "Telugu", code: "te", selected: false },
    { native: "മലയാളം", english: "Malayalam", code: "ml", selected: false },
  ];
  return (
    <PhoneFrame>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="px-4 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/15">
              <Zap className="h-4 w-4 text-blue-300" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[16px] font-bold leading-tight text-white">Choose your language</p>
              <p className="text-[10px] text-slate-400">Powered by i18next · 5 languages</p>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 px-4">
          {languages.map((l) => (
            <div
              key={l.code}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-3 ${
                l.selected ? "border-[#ef4444]/50 bg-[#ef4444]/10" : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div>
                <p className="text-[16px] font-semibold leading-tight text-slate-100">{l.native}</p>
                <p className="text-[10.5px] text-slate-400">{l.english}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-slate-400">{l.code}</span>
                {l.selected && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ef4444]/25">
                    <Check className="h-3 w-3 text-[#f87171]" aria-hidden="true" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Live preview */}
        <div className={`mx-4 mt-5 p-3.5 ${PANEL}`}>
          <div className="flex items-center gap-1.5">
            <LiveDot className="bg-blue-400" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-blue-300">
              Live preview · தமிழ் (ta)
            </p>
          </div>
          <div className="mt-2.5 rounded-lg border border-white/[0.07] bg-[#071019] p-3">
            <div className="flex flex-col items-center">
              <p className="font-display text-[15px] font-bold text-slate-100">அவசரம்</p>
              <p className="text-[9.5px] text-slate-500">Emergency</p>
              <span className="mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ef4444] to-[#b91c1c] shadow-[0_10px_26px_-8px_rgba(239,68,68,0.6)]">
                <Siren className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <p className="mt-1.5 text-[9.5px] font-bold tracking-widest text-white">SOS</p>
            </div>
          </div>
        </div>

        <div className="min-h-1 flex-1" />
        <p className="px-4 pb-5 text-[9.5px] leading-relaxed text-slate-500">
          Language preference is saved with your profile — the SOS flow, alerts and chat all follow it.
        </p>
      </div>
    </PhoneFrame>
  );
}

/* ---------- registry + surface ---------- */

interface MockupEntry {
  Component: () => ReactElement;
  frame: SrFrame;
  /** Real application route (from the repository) shown in the browser chrome. */
  routeLabel?: string;
}

const MOCKUP_REGISTRY: Record<string, MockupEntry> = {
  "citizen-dashboard": { Component: CitizenDashboardMockup, frame: "mobile" },
  "rescue-dashboard": { Component: RescueDashboardBody, frame: "desktop", routeLabel: "/rescue — rescue team dashboard" },
  "admin-dashboard": { Component: AdminDashboardBody, frame: "desktop", routeLabel: "/admin — admin dashboard" },
  "gps-tracking": { Component: GpsTrackingBody, frame: "desktop", routeLabel: "/rescue — live GPS tracking" },
  "silent-mode": { Component: SilentModeMockup, frame: "mobile" },
  multilingual: { Component: MultilingualMockup, frame: "mobile" },
};

/**
 * Renders one mockup on its design canvas, wrapped in the right device
 * chrome. The canvas scales as a single unit — exactly like an image.
 */
export function MockupSurface({ mockup, zoom = false }: { mockup: string; zoom?: boolean }) {
  const entry = MOCKUP_REGISTRY[mockup] ?? MOCKUP_REGISTRY["citizen-dashboard"];
  const design = SR_DESIGN[entry.frame];
  const { Component } = entry;
  return (
    <ScaledCanvas width={design.width} height={design.height} zoom={zoom}>
      {entry.frame === "desktop" ? (
        <BrowserFrame label={entry.routeLabel ?? "/smart-rescue"}>
          <Component />
        </BrowserFrame>
      ) : (
        <Component />
      )}
    </ScaledCanvas>
  );
}
