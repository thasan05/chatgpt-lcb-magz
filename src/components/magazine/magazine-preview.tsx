"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CoverPage } from "./cover-page";
import { ArticlePage } from "./article-page";
import type { MagazineDraft } from "@/lib/types";

/** One A4 page, with a warning above it when its content does not fit. */
function Page({ draft, children }: { draft: MagazineDraft; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tooLong, setTooLong] = useState(false);

  useEffect(() => {
    const measure = () => {
      const paper = ref.current?.querySelector(".magazine-paper");
      if (paper) setTooLong(paper.scrollHeight > paper.clientHeight + 1);
    };
    measure();
    document.fonts.ready.then(measure);
  }, [draft]);

  return (
    <div>
      {tooLong && <p role="status" className="no-print mb-3 rounded-2xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-900">This page holds more than fits on A4, so the end is cut off. Shorten the text.</p>}
      <div ref={ref} data-export-page>{children}</div>
    </div>
  );
}

export function MagazinePreview({ draft }: { draft: MagazineDraft }) {
  const colours = { "--mag-primary": draft.theme.primary, "--mag-accent": draft.theme.accent } as CSSProperties;
  return (
    <div className="overflow-x-auto">
      <div className="mx-auto grid w-max gap-10 px-4 py-8" id="magazine-preview" style={colours}>
        <Page draft={draft}><CoverPage draft={draft} /></Page>
        {draft.sections.map((section, index) => <Page key={section.id} draft={draft}><ArticlePage section={section} index={index} /></Page>)}
      </div>
    </div>
  );
}
