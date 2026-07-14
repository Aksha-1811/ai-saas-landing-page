"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { finalCtaContent } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 via-slate-900 to-indigo-600/20 px-8 py-16 text-center sm:px-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.15),transparent_60%)]" />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {finalCtaContent.headline}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              {finalCtaContent.subcopy}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={finalCtaContent.primaryCta.href} size="lg">
                {finalCtaContent.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button href={finalCtaContent.secondaryCta.href} variant="secondary" size="lg">
                {finalCtaContent.secondaryCta.label}
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
