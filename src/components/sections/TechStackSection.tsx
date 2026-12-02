"use client";

import { motion } from "framer-motion";
import { TechIcon } from "@/components/icons/TechIcons";
import { STACK_CATEGORIES } from "@/data/stack";

export function TechStackSection() {
  return (
    <section id="stack" className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      >
        <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-tight sm:text-6xl">
          <span className="block text-[var(--text-ink)]">TECH</span>
          <span className="block text-[var(--text-subtle)]">STACK</span>
        </h2>

        {/* Tajmirul 2-column category rows */}
        <div className="mt-10 space-y-12">
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="grid grid-cols-1 items-start gap-5 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-[240px_1fr]"
            >
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-subtle)] sm:text-3xl">
                {category.label}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.items.map((tool, idx) => (
                  <motion.div
                    key={tool.name}
                    data-sound="hover"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.32, delay: idx * 0.03, ease: "easeInOut" }}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]"
                  >
                    <TechIcon icon={tool.icon} className="h-6 w-6 shrink-0" />
                    <span className="text-sm font-medium text-[var(--text-ink)]">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
