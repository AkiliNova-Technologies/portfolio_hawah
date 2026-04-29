"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const values = ["Clarity", "Influence", "Trust", "Precision"];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-white px-6 py-24"
    >
      <div className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#E8DCCB]/40 blur-3xl" />
      <div className="absolute right-0 bottom-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.8fr_1.2fr]"
      >
        <motion.div variants={fadeUp}>
          <p className="text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
            About
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#1A1A1A] md:text-5xl">
            A refined approach to opportunity and influence.
          </h2>

          <div className="mt-8 h-px w-24 bg-[#587A96]/40" />
        </motion.div>

        <motion.div variants={fadeUp} className="relative">
          <div className="absolute -left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[#587A96]/30 via-black/10 to-transparent md:block" />

          <div className="px-2 backdrop-blur sm:px-6 md:px-10">
            <div className="space-y-4 text-lg leading-8 text-[#6E6E6E]">
              <p>
                I specialize in identifying opportunity where others see noise.
                My work sits at the intersection of communication, strategy, and
                human insight.
              </p>

              <p>
                Through thoughtful positioning and relationship-building, I help
                businesses connect with clients who align with their vision and
                value.
              </p>

              <p className="font-medium text-[#1A1A1A]">
                My approach is not volume-driven. It is precision-driven.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {values.map((value) => (
                <div
                  key={value}
                  className="rounded-full border border-black/10 bg-white px-4 py-3 text-center text-xs font-medium tracking-[0.2em] text-[#587A96] uppercase"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}