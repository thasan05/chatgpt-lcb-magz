"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { MagazineDraft } from "@/lib/types";

export function CoverPage({ draft }: { draft: MagazineDraft }) {
  const { cover, theme } = draft;
  return (
    <motion.section layout className="magazine-paper print-safe relative isolate overflow-hidden rounded-[2rem] bg-[#061829] p-10 text-white">
      <Image src={cover.image} alt="Magazine cover" fill className="-z-20 object-cover" sizes="794px" priority />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(140deg,rgba(6,24,41,.94),rgba(10,102,194,.62)_48%,rgba(0,194,255,.18))]" />
      <div className="absolute -right-28 top-10 h-96 w-96 rounded-full border border-white/20" />
      <div className="absolute bottom-0 left-0 h-72 w-full bg-gradient-to-t from-[#061829] to-transparent" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-lg font-black text-[#0A66C2] shadow-2xl">{cover.logoText}</div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-100">LinkedIn Community</p>
            <p className="text-sm text-white/70">Bangladesh Magazine System</p>
          </div>
        </div>
        <div className="rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm backdrop-blur">{cover.edition}</div>
      </div>

      <div className="mt-40 max-w-2xl">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-[.24em] text-cyan-100 backdrop-blur">
          {cover.date}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="font-serif text-7xl font-black leading-[.9] tracking-[-.06em] md:text-8xl">
          {cover.title}
        </motion.h1>
        <p className="mt-8 max-w-xl text-2xl leading-9 text-white/86">{cover.subtitle}</p>
      </div>

      <div className="absolute bottom-10 left-10 right-10 grid grid-cols-[1fr_auto] items-end gap-8 border-t border-white/20 pt-6">
        <p className="max-w-md text-sm uppercase tracking-[.24em] text-white/68">{cover.tagline}</p>
        <div className="rounded-3xl border border-white/25 bg-white/10 p-5 text-right backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[.25em] text-cyan-100">Template</p>
          <p className="mt-1 text-lg font-bold capitalize">{theme.template.replaceAll("-", " ")}</p>
        </div>
      </div>
    </motion.section>
  );
}
