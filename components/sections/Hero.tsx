"use client";

import { motion } from "motion/react";
import { ArrowRight, FileText } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { heroContent } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="animate-gradient absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #7c3aed 0%, #4f46e5 40%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="animate-gradient absolute top-1/4 -right-32 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, #6366f1 0%, #7c3aed 50%, transparent 70%)",
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,#020617_100%)]" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge variant="violet" className="mb-6">
            {heroContent.eyebrow}
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Turn documents into{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              answers, insights, and action
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
            {heroContent.subcopy}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={heroContent.primaryCta.href} size="lg">
              {heroContent.primaryCta.label}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href={heroContent.secondaryCta.href} variant="secondary" size="lg">
              {heroContent.secondaryCta.label}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-1 shadow-2xl shadow-violet-600/10 backdrop-blur">
            <div className="rounded-lg bg-slate-900 p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-4">
                <FileText className="h-5 w-5 text-violet-400" />
                <span className="text-sm font-medium text-slate-300">
                  Q4 Financial Report.pdf
                </span>
              </div>
              <div className="space-y-4">
                <div className="rounded-lg bg-slate-800/60 p-4">
                  <p className="text-sm text-slate-400">
                    What were the key revenue drivers this quarter?
                  </p>
                </div>
                <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 p-4">
                  <p className="text-sm leading-relaxed text-slate-200">
                    Revenue grew 23% QoQ, driven primarily by enterprise subscriptions
                    (+31%) and expansion in EMEA markets. See pages 12–14 for segment
                    breakdown.
                  </p>
                  <p className="mt-2 text-xs text-violet-400">
                    Sources: Q4 Financial Report.pdf, p. 12–14
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
