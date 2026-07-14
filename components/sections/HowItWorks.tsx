"use client";

import { motion } from "motion/react";
import { Brain, Rocket, Upload } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howItWorksSteps } from "@/lib/constants";

const iconMap = {
  Upload,
  Brain,
  Rocket,
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-slate-800/60 bg-slate-900/30 py-24 sm:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="How it works"
            title="From upload to action in three steps"
            description="No complex setup. No training required. Just upload and start asking."
          />
        </motion.div>

        <div className="relative grid gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute top-16 hidden h-0.5 w-full bg-gradient-to-r from-transparent via-violet-600/40 to-transparent md:block" />

          {howItWorksSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-slate-950 shadow-lg shadow-violet-600/10">
                  <Icon className="h-7 w-7 text-violet-400" />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
