// components/sections/ApproachSection.tsx

"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Understand the Brand",
    text: "Clarify the business, offer, target audience, and growth direction.",
  },
  {
    number: "02",
    title: "Identify the Right Opportunities",
    text: "Focus on clients and partnerships that align with the business vision.",
  },
  {
    number: "03",
    title: "Build the Conversation",
    text: "Create meaningful engagement that opens doors without sounding forced.",
  },
  {
    number: "04",
    title: "Convert into Partnership",
    text: "Guide the relationship toward trust, clarity, and long-term value.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative isolate overflow-hidden bg-white px-6 py-24"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      <div className="absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#E8DCCB]/40 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto max-w-7xl"
      >
        <motion.div
          variants={fadeUp}
          className="grid gap-10 md:grid-cols-[0.75fr_1.25fr]"
        >
          <div>
            <p className="text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
              Approach
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-[#1A1A1A] md:text-5xl">
              A process built on clarity, timing, and trust.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-[#6E6E6E] md:pt-12">
            Every opportunity begins with understanding. The process is designed
            to move from insight to alignment, then from conversation to lasting
            partnership.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-16 grid gap-5 md:grid-cols-4"
        >
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative min-h-[320px] overflow-hidden rounded-[1.5rem] border border-black/5 bg-[#F8F4EE] p-7 transition-all duration-300 hover:bg-[#314B63] hover:text-white hover:shadow-2xl hover:shadow-black/10"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full border border-black/10 transition-colors duration-300 group-hover:border-white/20" />

              <span className="text-sm font-medium tracking-[0.3em] text-[#587A96] transition-colors duration-300 group-hover:text-white/60">
                {step.number}
              </span>

              <div className="mt-16">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {step.title}
                </h3>

                <p className="mt-5 leading-7 text-[#6E6E6E] transition-colors duration-300 group-hover:text-white/70">
                  {step.text}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}