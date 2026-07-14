"use client";

import { motion } from "motion/react";
import { Lightbulb, MessageSquare, Zap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap = {
  MessageSquare,
  Lightbulb,
  Zap,
};

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to work with documents"
            description="Three powerful pillars that transform how your team interacts with information."
          />
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "group rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition-colors hover:border-violet-500/30 hover:bg-slate-900",
                )}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/10 text-violet-400 transition-colors group-hover:bg-violet-600/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
