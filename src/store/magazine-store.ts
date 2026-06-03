"use client";

import { create } from "zustand";
import type { MagazineDraft, MagazineSection, MagazineTemplateId } from "@/lib/types";
import { initialDraft } from "@/lib/sample-data";
import { estimateReadingTime } from "@/lib/layout-engine";

interface MagazineState {
  draft: MagazineDraft;
  selectedSectionId: string;
  autosavedAt: string;
  updateCover: (field: keyof MagazineDraft["cover"], value: string) => void;
  updateTheme: (patch: Partial<MagazineDraft["theme"]>) => void;
  selectTemplate: (template: MagazineTemplateId) => void;
  updateSection: (id: string, patch: Partial<MagazineSection>) => void;
  reorderSections: (activeId: string, overId: string) => void;
  selectSection: (id: string) => void;
}

const stamp = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export const useMagazineStore = create<MagazineState>((set) => ({
  draft: initialDraft,
  selectedSectionId: initialDraft.sections[0]?.id ?? "",
  autosavedAt: stamp(),
  updateCover: (field, value) => set((state) => ({ draft: { ...state.draft, cover: { ...state.draft.cover, [field]: value } }, autosavedAt: stamp() })),
  updateTheme: (patch) => set((state) => ({ draft: { ...state.draft, theme: { ...state.draft.theme, ...patch } }, autosavedAt: stamp() })),
  selectTemplate: (template) => set((state) => ({ draft: { ...state.draft, theme: { ...state.draft.theme, template } }, autosavedAt: stamp() })),
  updateSection: (id, patch) => set((state) => ({
    draft: {
      ...state.draft,
      sections: state.draft.sections.map((section) => {
        if (section.id !== id) return section;
        const next = { ...section, ...patch };
        return { ...next, readingTime: estimateReadingTime(next.body) };
      })
    },
    autosavedAt: stamp()
  })),
  reorderSections: (activeId, overId) => set((state) => {
    const sections = [...state.draft.sections];
    const activeIndex = sections.findIndex((section) => section.id === activeId);
    const overIndex = sections.findIndex((section) => section.id === overId);
    if (activeIndex < 0 || overIndex < 0) return state;
    const [moved] = sections.splice(activeIndex, 1);
    sections.splice(overIndex, 0, moved);
    return { draft: { ...state.draft, sections }, autosavedAt: stamp() };
  }),
  selectSection: (id) => set({ selectedSectionId: id })
}));
