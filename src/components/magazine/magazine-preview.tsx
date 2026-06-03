"use client";

import { CoverPage } from "./cover-page";
import { ArticlePage } from "./article-page";
import type { MagazineDraft } from "@/lib/types";

export function MagazinePreview({ draft }: { draft: MagazineDraft }) {
  return (
    <div className="mx-auto grid max-w-[860px] gap-10 py-8" id="magazine-preview">
      <div data-export-page><CoverPage draft={draft} /></div>
      {draft.sections.map((section, index) => <div key={section.id} data-export-page><ArticlePage section={section} index={index} /></div>)}
    </div>
  );
}
