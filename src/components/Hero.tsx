"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  HeartPulse,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Badge, GradientButton, GlassCard } from "@/components/ui";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-glow relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44"
    >
      <div className="absolute -right-20 top-20 h-[440px] w-[440px] rounded-full bg-teal-200/25 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.03fr_.97fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="eyebrow mb-6 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal-500" /> Care, measured
            precisely
          </div>
          <h1 className="max-w-[680px] text-[clamp(2.8rem,6vw,5.35rem)] font-extrabold leading-[1.02] text-[#17243b]">
            Accurate tests.
            <br />
            <span className="text-blue-600">Clearer tomorrows.</span>
          </h1>
          <p className="mt-7 max-w-[510px] text-[17px] leading-8 text-slate-600">
            Advanced diagnostics, thoughtful care, and results you can trust.
            Your health deserves a lab that makes every detail count.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <GradientButton>Book a test</GradientButton>
            <a
              href="tel:+918001234567"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:-translate-y-1"
            >
              <PhoneCall size={16} className="text-teal-500" /> Call now
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Badge tone="teal">
              <CheckCircle2 size={14} className="mr-1.5" /> NABL quality
            </Badge>
            <Badge>
              <ShieldCheck size={14} className="mr-1.5" /> Expert reviewed
            </Badge>
            <Badge tone="dark">10,000+ patients</Badge>
          </div>
        </motion.div>
        <div className="relative mx-auto w-full max-w-[500px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="relative aspect-[.91] overflow-hidden rounded-[38px] bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 p-5 shadow-2xl shadow-blue-700/20"
          >
            <div className="grid-paper absolute inset-0 opacity-20" />
            <div className="pulse-ring absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
            <div className="pulse-ring pulse-ring-delay absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
            <div className="absolute bottom-0 left-8 right-8 top-10 rounded-t-[150px] bg-white/15" />
            <div className="absolute bottom-[-20px] left-1/2 h-[370px] w-[250px] -translate-x-1/2 rounded-t-[150px] bg-white/90" />
            <div className="absolute bottom-20 left-1/2 grid h-28 w-28 -translate-x-1/2 place-items-center rounded-full bg-blue-100 text-blue-600">
              <span className="text-6xl font-light">+</span>
            </div>
            <div className="absolute bottom-9 left-1/2 h-2 w-36 -translate-x-1/2 rounded-full bg-slate-200" />
            <GlassCard className="absolute left-7 top-7 p-4">
              <HeartPulseIcon />
              <div className="mt-2 text-[10px] font-bold text-slate-500">
                VITALS IN CHECK
              </div>
              <div className="text-lg font-extrabold text-slate-800">
                98.4 <small className="text-xs font-medium">bpm</small>
              </div>
            </GlassCard>
            <div className="absolute bottom-10 right-5 rounded-2xl bg-[#17243b] p-4 text-white shadow-xl">
              <Clock3 size={17} className="text-teal-300" />
              <div className="mt-2 text-[10px] font-bold text-white/60">
                REPORT READY
              </div>
              <div className="text-sm font-bold">Same day</div>
            </div>
            <div className="absolute right-6 top-7 rounded-2xl bg-white px-4 py-3 text-xs font-extrabold text-slate-700 shadow-xl">
              Reports in <span className="text-blue-600">6 hours</span>
            </div>
          </motion.div>
          <div className="absolute -bottom-8 -left-5 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl md:-left-12">
            <div className="text-2xl font-extrabold text-slate-800">
              10k<span className="text-teal-500">+</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              tests completed
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function HeartPulseIcon() {
  return (
    <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-600">
      <HeartPulse size={17} />
    </div>
  );
}
