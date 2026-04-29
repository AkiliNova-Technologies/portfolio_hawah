"use client";

import { IconBrandWhatsapp } from "@tabler/icons-react";
import { motion } from "framer-motion";

export function ContactSection() {
  return (
    <section id="contact" className="relative isolate px-6 py-24">
      <div className="absolute left-[-10%] top-10 -z-10 h-80 w-80 rounded-full bg-[#E8DCCB]/40 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl rounded-[2rem] bg-[#1A1A1A] px-10 py-16 text-center text-white md:px-18"
      >
        <p className="text-sm tracking-[0.35em] text-white/50 uppercase">
          Let’s Connect
        </p>

        <h2 className="mt-5 text-4xl w-3xl max-w-full text-center mx-auto font-semibold sm:text-xl md:text-6xl">
          Ready to create the right conversation?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
          Whether you are building a brand, launching a service, or looking for
          the right clients, the first step is a meaningful conversation.
        </p>

        {/* Contact Options */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:hawahnaiga000@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-medium text-[#1A1A1A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8DCCB] hover:shadow-lg"
          >
            Send an Email
          </a>

          <a
            href="https://wa.me/256767110711"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              <IconBrandWhatsapp className="h-5 w-5 text-white" />
            </span>
            Chat on WhatsApp
          </a>
        </div>

        <div className="mx-auto mt-12 h-px w-24 bg-white/20" />

        {/* closing line */}
        <p className="mt-6 text-sm text-white/50">
          Expect clarity, intention, and a conversation that moves things forward.
        </p>
      </motion.div>
    </section>
  );
}