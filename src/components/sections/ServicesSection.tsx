"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Client Acquisition Strategy",
    description:
      "Positioning businesses to attract aligned, serious, and high-value clients.",
  },
  {
    title: "Relationship Development",
    description:
      "Transforming initial conversations into trust-based business opportunities.",
  },
  {
    title: "Market Positioning Support",
    description:
      "Refining how a brand is perceived so it communicates authority and value.",
  },
  {
    title: "Opportunity Mapping",
    description:
      "Identifying untapped channels, prospects, and strategic growth openings.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden px-6 pb-24"
    >
      <div className="absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#E8DCCB]/40 blur-3xl" />
      <div className="absolute left-0 bottom-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto max-w-7xl"
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.35em] text-[#587A96] uppercase">
            Services
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#1A1A1A] md:text-5xl">
            Growth services built around trust, clarity, and conversion.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/10"
            >

              <div className="relative z-10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium tracking-[0.3em] text-[#587A96] uppercase">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight text-[#1A1A1A]">
                  {service.title}
                </h3>

                <p className="mt-2 leading-7 text-[#6E6E6E]">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}