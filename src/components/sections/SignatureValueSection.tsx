"use client";

import { motion } from "framer-motion";

const values = [
  "Client Acquisition",
  "Relationship Intelligence",
  "Brand Positioning",
  "Opportunity Mapping",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function SignatureValueSection() {
  return (
    <section className="relative isolate px-6 py-24">
      {/* Background glow */}
      <div className="absolute -top-20 left-[-10%] -z-10 h-96 w-96 rounded-full bg-[#587A96]/20 blur-3xl" />
      <div className="absolute bottom-[-6rem] right-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-[#E8DCCB]/30 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto max-w-7xl rounded-[2rem] bg-[#314B63] px-8 py-16 text-white shadow-2xl shadow-black/10 md:px-14"
      >
        {/* Top Label */}
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.35em] text-white/60 uppercase"
        >
          Signature Value
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="mt-5 max-w-4xl text-4xl leading-tight font-semibold tracking-tight md:text-6xl"
        >
          I connect{" "}
          <span className="relative inline-block">
            vision-led
            <span className="absolute -bottom-1 left-0 h-3 w-full bg-white/10 rounded-full" />
          </span>{" "}
          businesses with the right people, conversations, and opportunities.
        </motion.h2>

        {/* Divider line */}
        <motion.div
          variants={fadeUp}
          className="mt-8 h-px w-24 bg-white/20"
        />

        {/* Cards */}
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-12 grid gap-5 md:grid-cols-4"
        >
          {values.map((value) => (
            <motion.div
              key={value}
              variants={fadeUp}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              {/* subtle hover glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-white/10 to-transparent" />

              <p className="relative z-10 text-sm font-medium tracking-wide">
                {value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}