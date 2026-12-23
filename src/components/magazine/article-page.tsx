"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Sparkles } from "lucide-react";
import type { MagazineSection } from "@/lib/types";
import { decideLayout } from "@/lib/layout-engine";
import { clsx } from "clsx";

const paragraphs = (body: string) => body.split(/\n\s*\n/).map((text) => text.trim()).filter(Boolean);

function Gallery({ section }: { section: MagazineSection }) {
  // The first photo is already in the page header
  const images = section.images.slice(1, 5);
  if (images.length === 0) return null;
  return (
    <div className={clsx("grid gap-3", images.length > 2 ? "grid-cols-2" : "grid-cols-1")}>
      {images.map((image, index) => (
        <figure key={image.id} className={clsx("relative overflow-hidden rounded-[1.5rem] bg-slate-100", index === 0 && images.length > 2 ? "col-span-2 h-64" : "h-44")}>
          <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-700 hover:scale-105" sizes="420px" />
          {image.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[10px] uppercase tracking-widest text-white backdrop-blur">{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function ArticlePage({ section, index }: { section: MagazineSection; index: number }) {
  const decision = decideLayout(section);
  const content = paragraphs(section.body);
  const firstImage = section.images[0];

  return (
    <motion.article layout className="magazine-paper print-safe relative overflow-hidden rounded-[2rem] p-10 text-slate-950">
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[var(--mag-primary)] to-[var(--mag-accent)]" />
      <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-blue-100/80 blur-3xl" />
      <header className="relative grid gap-7">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-[var(--mag-primary)]"><Sparkles size={15} />{section.category}</div>
          <div className="text-xs font-semibold text-slate-400">Page {String(index + 2).padStart(2, "0")}</div>
        </div>
        <div className={clsx("grid gap-7", decision.style === "minimal" ? "" : "grid-cols-[1.15fr_.85fr]")}> 
          <div>
            <h2 className="font-serif text-5xl font-black leading-[.98] tracking-[-.045em] text-slate-950">{section.title}</h2>
            <p className="mt-4 text-xl leading-8 text-slate-600">{section.subtitle}</p>
            <div className="mt-6 flex items-center gap-3">
              <Image src={section.author.avatar} alt={section.author.name} width={52} height={52} className="h-13 w-13 rounded-2xl object-cover" />
              <div>
                <p className="font-bold text-slate-900">{section.author.name}</p>
                <p className="text-sm text-slate-500">{section.author.designation} · {section.author.company}</p>
              </div>
              <Linkedin className="ml-auto text-[var(--mag-primary)]" size={20} />
            </div>
          </div>
          {firstImage && decision.imageTreatment !== "inline" && (
            <figure className="relative min-h-72 overflow-hidden rounded-[2rem] bg-slate-100 shadow-2xl shadow-blue-900/10">
              <Image src={firstImage.src} alt={firstImage.alt} fill className="object-cover" sizes="360px" />
            </figure>
          )}
        </div>
      </header>

      <main className={clsx("relative mt-8 grid gap-8", decision.style === "photo-heavy" || decision.style === "mosaic" ? "grid-cols-[.9fr_1.1fr]" : "grid-cols-[1fr_.42fr]")}> 
        <section>
          <div className={clsx("text-[15px] leading-7 text-slate-700", decision.columns === 3 ? "columns-3" : decision.columns === 2 ? "columns-2" : "columns-1")}>
            {content.map((paragraph, i) => (
              <p key={i} className={clsx("mb-4", i === 0 && "first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:float-left first-letter:mr-2 first-letter:leading-[.8] first-letter:text-[var(--mag-primary)]")}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {section.highlights.map((item) => <div key={item} className="rounded-2xl bg-blue-50 p-4 text-sm font-bold text-[var(--mag-primary)]">{item}</div>)}
          </div>
        </section>

        <aside className="grid content-start gap-5">
          {section.quotes.map((quote) => (
            <blockquote key={quote} className="rounded-[1.75rem] bg-[#061829] p-6 font-serif text-2xl font-bold leading-8 text-white shadow-2xl shadow-slate-900/20">
              “{quote}”
            </blockquote>
          ))}
          {(decision.style === "photo-heavy" || decision.style === "mosaic") && <Gallery section={section} />}
          <div className="flex flex-wrap gap-2">
            {section.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500">#{tag}</span>)}
          </div>
        </aside>
      </main>
    </motion.article>
  );
}
