"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "She has a natural ability to understand people, identify opportunity, and create conversations that lead to real value.",
    name: "Albert Watbin",
    role: "Founder / Business Owner",
  },
  {
    quote:
      "Her approach is calm, intentional, and highly professional. She does not just connect people — she builds trust.",
    name: "Client Name",
    role: "Managing Director",
  },
  {
    quote:
      "Working with her helped us communicate our value more clearly and approach the right clients with confidence.",
    name: "Client Name",
    role: "Operations Lead",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function TestimonialsSection() {
  return (
    <section className="relative isolate bg-white overflow-hidden px-6 py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      <div className="absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#E8DCCB]/40 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto max-w-7xl"
      >
        <motion.div variants={fadeUp}>
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
              Testimonials
            </p>

            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">
              Trusted for clarity, confidence, and meaningful connections.
            </h2>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.quote}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[1.5rem]  border border-black/5 bg-[#F8F4EE] p-8 transition-all duration-300 hover:bg-[#314B63] hover:text-white hover:shadow-2xl hover:shadow-black/5"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full border border-black/10 transition-colors duration-300 group-hover:border-white/20" />

              <span className="mb-3 block text-4xl leading-none text-[#587A96]/30 group-hover:text-white/30">
                “
              </span>

              <p className="text-lg leading-8 text-[#1A1A1A] group-hover:text-white/90">
                {item.quote}
              </p>

              <div className="mt-8 border-t border-black/10 pt-5">
                <h3 className="font-semibold text-[#1A1A1A] group-hover:text-white/90">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-[#6E6E6E] group-hover:text-white/50">
                  {item.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
