"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper pt-20 pb-32 lg:pt-32 lg:pb-40 blueprint-divider">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blueprint-teal/10 border border-blueprint-teal/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-signal-green animate-pulse" />
              <span className="text-xs font-mono text-blueprint-teal font-medium uppercase tracking-wider">Accepting New Projects</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-navy mb-6 leading-[1.1]">
              We build websites that build your business.
            </h1>

            <p className="text-lg text-slate mb-8 max-w-xl">
              Professional, fast, and highly-converting websites for cafes, restaurants, homestays, and local businesses in Assam and across India. Get online without the stress.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center bg-ink-navy text-paper px-6 py-3 rounded text-base font-medium hover:bg-ink-navy/90 transition-colors"
              >
                Get a Free Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="#portfolio"
                className="inline-flex items-center justify-center bg-transparent border border-ink-navy text-ink-navy px-6 py-3 rounded text-base font-medium hover:bg-ink-navy/5 transition-colors"
              >
                View Our Work
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4 text-sm font-mono text-slate/70">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate border-2 border-paper flex items-center justify-center text-xs text-paper">
                    {String.fromCharCode(64+i)}
                  </div>
                ))}
              </div>
              <p>Trusted by 50+ local businesses</p>
            </div>
          </motion.div>

          <div className="relative w-full aspect-square lg:aspect-[4/3] flex items-center justify-center">
            {/* The Blueprint to Building Animation */}
            <div className="relative w-full max-w-lg">

              {/* Stage 1: The Blueprint / No Website */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute inset-0 border-2 border-dashed border-blueprint-teal/40 bg-blueprint-teal/5 rounded-lg flex flex-col items-center justify-center"
              >
                <motion.svg
                  className="w-full h-full absolute inset-0 text-blueprint-teal/20"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M 10 10 L 90 10 L 90 90 L 10 90 Z"
                    fill="none"
                    strokeWidth="1"
                    stroke="currentColor"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M 10 30 L 90 30 M 10 70 L 90 70"
                    fill="none"
                    strokeWidth="0.5"
                    stroke="currentColor"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                  />
                </motion.svg>

                <div className="text-center z-10 space-y-2">
                  <div className="font-mono text-sm text-blueprint-teal border border-blueprint-teal px-2 py-1 inline-block">
                    STATUS: NO WEBSITE
                  </div>
                  <div className="w-32 h-2 bg-blueprint-teal/20 mx-auto mt-4" />
                  <div className="w-24 h-2 bg-blueprint-teal/20 mx-auto" />
                </div>

                {/* Measurement ticks */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full pb-2 font-mono text-[10px] text-blueprint-teal/50">1200px</div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pr-2 font-mono text-[10px] text-blueprint-teal/50 rotate-[-90deg]">800px</div>
              </motion.div>

              {/* Stage 2: The Resolved Website */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.2, duration: 0.8, ease: "easeOut" }}
                className="w-full bg-paper rounded-lg shadow-2xl border border-slate/10 overflow-hidden relative z-10"
              >
                {/* Browser Chrome */}
                <div className="bg-slate/5 border-b border-slate/10 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-slate/20" />
                    <div className="w-3 h-3 rounded-full bg-slate/20" />
                    <div className="w-3 h-3 rounded-full bg-slate/20" />
                  </div>
                  <div className="mx-auto bg-white rounded text-center text-[10px] font-mono text-slate/40 px-8 py-1">
                    yourbusiness.com
                  </div>
                </div>
                {/* Mockup Content */}
                <div className="p-4 sm:p-6 bg-white aspect-[4/3] flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <div className="font-display font-bold text-lg text-ink-navy">Cafe Assam</div>
                    <div className="flex gap-4">
                      <div className="w-8 h-2 bg-slate/10 rounded" />
                      <div className="w-8 h-2 bg-slate/10 rounded" />
                    </div>
                  </div>
                  <div className="space-y-4 max-w-[70%]">
                    <div className="h-6 bg-ink-navy/90 rounded w-full" />
                    <div className="h-6 bg-ink-navy/90 rounded w-3/4" />
                    <div className="h-3 bg-slate/10 rounded w-full mt-4" />
                    <div className="h-3 bg-slate/10 rounded w-5/6" />
                    <div className="mt-6 w-24 h-8 bg-brass rounded" />
                  </div>
                  <div className="mt-auto grid grid-cols-3 gap-4">
                    <div className="aspect-video bg-slate/5 rounded" />
                    <div className="aspect-video bg-slate/5 rounded" />
                    <div className="aspect-video bg-slate/5 rounded" />
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blueprint-teal/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
