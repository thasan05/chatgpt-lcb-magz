"use client";

import { useState } from "react";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Download, FileImage, GripVertical, Palette, Save, WandSparkles } from "lucide-react";
import { magazineTemplates } from "@/lib/templates";
import { useMagazineStore } from "@/store/magazine-store";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { exportNodesAsPdf, exportNodeAsPng } from "@/lib/export";
import { decideLayout } from "@/lib/layout-engine";
import type { MagazineSection } from "@/lib/types";

function SortableSection({ section, selected }: { section: MagazineSection; selected: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: section.id });
  const selectSection = useMagazineStore((state) => state.selectSection);
  return (
    <button
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      onClick={() => selectSection(section.id)}
      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${selected ? "border-blue-300 bg-blue-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}
    >
      <span {...attributes} {...listeners} className="cursor-grab text-slate-400"><GripVertical size={18} /></span>
      <span className="grid flex-1 gap-1">
        <span className="text-sm font-bold text-slate-900">{section.title}</span>
        <span className="text-xs uppercase tracking-widest text-slate-400">{section.type} · {section.readingTime}</span>
      </span>
    </button>
  );
}

export function EditorPanel() {
  const { draft, selectedSectionId, autosavedAt, updateCover, updateTheme, selectTemplate, updateSection, reorderSections, resetDraft } = useMagazineStore();
  const selected = draft.sections.find((section) => section.id === selectedSectionId) ?? draft.sections[0];

  const onDragEnd = (event: DragEndEvent) => {
    if (event.over && event.active.id !== event.over.id) reorderSections(String(event.active.id), String(event.over.id));
  };

  const pages = () => Array.from(document.querySelectorAll<HTMLElement>("[data-export-page] > .magazine-paper"));

  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  const runExport = async (task: () => Promise<void>) => {
    setExporting(true);
    setExportError("");
    try {
      await task();
    } catch {
      setExportError("Export stopped because a photo could not be loaded. Check the image links, then try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <aside className="no-print sticky top-0 h-screen overflow-y-auto border-r border-white/80 bg-white/75 p-5 backdrop-blur-2xl">
      <div className="rounded-[2rem] bg-[#061829] p-5 text-white shadow-2xl shadow-blue-950/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-200">LCB Studio</p>
            <h1 className="mt-2 text-2xl font-black tracking-[-.04em]">Magazine Builder</h1>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#0A66C2] font-black">in</div>
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-sm text-white/75"><Save size={16} /> {autosavedAt ? `Saved in this browser ${autosavedAt}` : "Saves in this browser as you type"}</div>
      </div>

      <div className="mt-5 grid gap-3">
        <Button disabled={exporting} onClick={() => runExport(() => exportNodesAsPdf(pages()))}><Download size={16} /> {exporting ? "Exporting…" : "Export magazine PDF"}</Button>
        <Button variant="secondary" disabled={exporting} onClick={() => runExport(async () => { if (pages()[0]) await exportNodeAsPng(pages()[0], "lcb-cover.png"); })}><FileImage size={16} /> Export cover PNG</Button>
        <Button variant="ghost" onClick={() => { if (window.confirm("Replace your work with the sample magazine? This cannot be undone.")) resetDraft(); }}>Start again from the sample</Button>
        {exportError && <p role="alert" className="text-sm font-semibold text-red-700">{exportError}</p>}
      </div>

      <section className="mt-6 grid gap-4 rounded-[2rem] border border-white bg-white/80 p-5 shadow-xl shadow-slate-200/40">
        <h2 className="flex items-center gap-2 font-black text-slate-950"><WandSparkles size={18} className="text-[#0A66C2]" /> Cover Generator</h2>
        <Field label="Title"><Input value={draft.cover.title} onChange={(e) => updateCover("title", e.target.value)} /></Field>
        <Field label="Subtitle"><Textarea value={draft.cover.subtitle} onChange={(e) => updateCover("subtitle", e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Edition"><Input value={draft.cover.edition} onChange={(e) => updateCover("edition", e.target.value)} /></Field>
          <Field label="Date"><Input value={draft.cover.date} onChange={(e) => updateCover("date", e.target.value)} /></Field>
        </div>
        <Field label="Cover image URL"><Input value={draft.cover.image} onChange={(e) => updateCover("image", e.target.value)} /></Field>
        <p className="text-xs leading-5 text-slate-500">Links from images.unsplash.com and www.linkedincommunitybangladesh.com work.</p>
      </section>

      <section className="mt-6 grid gap-4 rounded-[2rem] border border-white bg-white/80 p-5 shadow-xl shadow-slate-200/40">
        <h2 className="flex items-center gap-2 font-black text-slate-950"><Palette size={18} className="text-[#0A66C2]" /> Template System</h2>
        <div className="grid gap-2">
          {Object.entries(magazineTemplates).map(([id, template]) => (
            <button key={id} onClick={() => selectTemplate(id as keyof typeof magazineTemplates)} className={`rounded-2xl border p-3 text-left transition ${draft.theme.template === id ? "border-blue-300 bg-blue-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
              <span className="font-bold text-slate-900">{template.name}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">{template.description}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Primary"><Input type="color" value={draft.theme.primary} onChange={(e) => updateTheme({ primary: e.target.value })} /></Field>
          <Field label="Accent"><Input type="color" value={draft.theme.accent} onChange={(e) => updateTheme({ accent: e.target.value })} /></Field>
        </div>
      </section>

      <section className="mt-6 grid gap-4 rounded-[2rem] border border-white bg-white/80 p-5 shadow-xl shadow-slate-200/40">
        <h2 className="font-black text-slate-950">Drag & Drop Sections</h2>
        <DndContext onDragEnd={onDragEnd}>
          <SortableContext items={draft.sections.map((section) => section.id)} strategy={verticalListSortingStrategy}>
            <div className="grid gap-2">{draft.sections.map((section) => <SortableSection key={section.id} section={section} selected={section.id === selectedSectionId} />)}</div>
          </SortableContext>
        </DndContext>
      </section>

      {selected && <section className="mt-6 grid gap-4 rounded-[2rem] border border-white bg-white/80 p-5 shadow-xl shadow-slate-200/40">
        <h2 className="font-black text-slate-950">Live Article Editor</h2>
        <Field label="Title"><Input value={selected.title} onChange={(e) => updateSection(selected.id, { title: e.target.value })} /></Field>
        <Field label="Subtitle"><Textarea value={selected.subtitle} onChange={(e) => updateSection(selected.id, { subtitle: e.target.value })} /></Field>
        <Field label="Body"><Textarea className="min-h-56" value={selected.body} onChange={(e) => updateSection(selected.id, { body: e.target.value })} /></Field>
        <p className="text-xs leading-5 text-slate-500">Leave an empty line to start a new paragraph. Layout: {decideLayout(selected).reason}</p>
      </section>}
    </aside>
  );
}
