"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { EditorPanel } from "@/components/editor/editor-panel";
import { MagazinePreview } from "@/components/magazine/magazine-preview";
import { useMagazineStore } from "@/store/magazine-store";
import { magazineTemplates } from "@/lib/templates";

export default function Home() {
  const draft = useMagazineStore((state) => state.draft);
  useEffect(() => { void useMagazineStore.persist.rehydrate(); }, []);
  const activeTemplate = magazineTemplates[draft.theme.template];

  return (
    <main className="editor-grid min-h-screen">
      <EditorPanel />
      <section className="blueprint min-w-0 overflow-x-hidden px-4 py-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="no-print glass mx-auto mb-6 max-w-[860px] rounded-[2rem] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.24em] text-[#0A66C2]">Live editorial preview</p>
              <h2 className="mt-2 text-3xl font-black tracking-[-.04em] text-slate-950">{draft.cover.title}</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">AI-assisted layout engine is using <strong>{activeTemplate.name}</strong>: {activeTemplate.personality}.</p>
            </div>
            <div className="rounded-2xl bg-[#061829] px-4 py-3 text-right text-white">
              <p className="text-xs uppercase tracking-[.2em] text-cyan-200">Format</p>
              <p className="font-black">{draft.theme.format} · Print safe</p>
            </div>
          </div>
        </motion.div>
        <MagazinePreview draft={draft} />
      </section>
    </main>
  );
}
