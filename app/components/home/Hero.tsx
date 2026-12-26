"use client";

import { motion } from "motion/react";
import Image from "next/image";

import Container from "../common/Container";
import Button from "../common/Button";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="min-h-[calc(100svh-80px)] overflow-hidden bg-[#f9f9ff] pt-20">
      <Container>
        <div className="grid min-h-[calc(100svh-80px)] items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-12">

          {/* =========================
              LEFT CONTENT
          ========================== */}
          <motion.div
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
          >

            {/* Eyebrow */}
            <motion.p
              variants={reveal}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]"
            >
              The Modern Archive
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={reveal}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="serif mt-5 text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl lg:text-7xl"
            >
              Preserve Your Adventures in Stunning Photobooks
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={reveal}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-8 text-[#44474d] sm:text-lg"
            >
              Transform your digital memories into tactile,
              heirloom-quality keepsakes. Curated layouts,
              archival materials, and uncompromising
              craftsmanship for your most treasured moments.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={reveal}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap gap-4"
            >

              <Button href="/collections">
                Start Creating
              </Button>

              <Button
                href="/photos"
                variant="outline"
              >
                Explore Gallery
              </Button>

            </motion.div>

          </motion.div>

          {/* =========================
              RIGHT IMAGE
          ========================== */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >

            {/* Image Container */}
            <div className="group relative aspect-[5/6] overflow-hidden bg-[#f5f0e8] shadow-[0_24px_70px_rgba(17,28,44,0.14)]">

              <Image
                src="/images/hero.png"
                alt="Lumora photobook"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

            </div>

            {/* =========================
                FLOATING LABEL
            ========================== */}
            <motion.div
              className="absolute bottom-5 left-5 bg-white/95 px-5 py-4 shadow-sm backdrop-blur-sm"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >

              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#775a19]">
                Crafted to Last
              </p>

              <p className="serif mt-1 text-lg text-[#111c2c]">
                Your story, preserved.
              </p>

            </motion.div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}