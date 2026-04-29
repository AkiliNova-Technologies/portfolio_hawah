// components/sections/ImpactSection.tsx

"use client";

import { motion } from "framer-motion";

const impact = [
  "Opened conversations with high-value potential clients",
  "Strengthened business visibility through intentional engagement",
  "Built trust and confidence across target audiences",
  "Converted interest into meaningful business opportunities",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function ImpactSection() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      <div className="absolute -left-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-[#E8DCCB]/45 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto max-w-7xl"
      >
        <motion.div
          variants={fadeUp}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
            Impact
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#1A1A1A] md:text-5xl">
            Quiet influence. Visible results.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6E6E6E]">
            Her value is seen in the conversations opened, the trust created,
            and the business opportunities that begin with intentional presence.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="relative mx-auto mt-4 max-w-5xl"
        >
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-black/10 to-transparent md:block" />

          <div className="grid gap-2 md:grid-cols-2">
            {impact.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-[1.5rem] border border-black/5 bg-white p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-black/5 ${
                  index % 2 === 0 ? "md:mr-10 md:mt-14" : "md:ml-10 md:mt-14"
                }`}
              >
                <span className="mb-6 block text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
                  0{index + 1}
                </span>

                <p className="max-w-md text-xl leading-8 font-medium text-[#1A1A1A]">
                  {item}
                </p>

                <div className="mt-6 h-px w-16 bg-[#587A96]/30" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}