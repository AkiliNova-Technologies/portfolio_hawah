"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-36 pb-28 md:pt-44">
      {/* Background decorative elements */}
      <div className="absolute left-[-12rem] top-20 -z-10 h-96 w-96 rounded-full bg-[#E8DCCB]/60 blur-3xl" />
      <div className="absolute right-[-12rem] bottom-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#587A96]/20 blur-3xl" />

      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <div className="absolute left-6 top-36 hidden h-40 w-px bg-gradient-to-b from-[#587A96]/40 to-transparent lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[1.1fr_0.9fr]">
        {/* Text Content */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mb-6 text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase"
          >
            Strategic Growth Partner
          </motion.p>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="max-w-4xl text-5xl leading-tight font-semibold tracking-tight text-[#1A1A1A] md:text-7xl"
          >
            Turning conversations into{" "}
            <span className="relative inline-block">
              high-value
              <span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#E8DCCB]/80 -z-10" />
            </span>{" "}
            partnerships.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-[#6E6E6E]"
          >
            I help forward-thinking businesses attract the right clients, build
            meaningful relationships, and create opportunities that lead to
            sustainable growth.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group rounded-full bg-[#1A1A1A] px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#314B63] hover:shadow-xl hover:shadow-[#314B63]/20"
            >
              Start a Conversation
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#services"
              className="rounded-full border border-black/10 bg-white/60 px-7 py-3 text-sm font-medium text-[#1A1A1A] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
            >
              Explore My Work
            </a>
          </motion.div>

        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, x: 42, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* <div className="absolute -left-5 top-10 h-28 w-28 rounded-full bg-[#587A96]/10" /> */}
          {/* <div className="absolute -right-6 bottom-20 h-36 w-36 rounded-full border border-[#E8DCCB]" /> */}

          <div className="relative aspect-[4/5] rounded-[2rem] bg-[#E8DCCB] p-4 shadow-2xl shadow-black/10">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-white/70">
              <Image
                src="/profile.jpeg"
                alt="Hawah Naiga"
                fill
                priority
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}