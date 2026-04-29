"use client";

import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

type SectionWrapperProps = PropsWithChildren<{
  id: string;
  title?: string;
  className?: string;
}>;

export default function SectionWrapper({
  id,
  title,
  className = "",
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`snap-start min-h-screen scroll-mt-28 px-6 py-24 md:px-12 lg:px-20 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-6xl"
      >
        {title ? (
          <h2 className="mb-10 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
            {title}
          </h2>
        ) : null}
        {children}
      </motion.div>
    </section>
  );
}
