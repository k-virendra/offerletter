"use client";

import type { CSSProperties, ReactNode } from "react";
import type { LetterDocument } from "@/lib/letter/types";
import { BlockView, Flow, INK, LogoOrWordmark, LogoWatermark, MUTED, PageBox, Runs, signatureSides, standardFlow, summaryFacts, type BlockLook, type FlowItem, type LetterStyle } from "./kit";

// Editorial: set like a magazine feature. A very large light title, a lead paragraph and headings in the margin.

const HAIR = "#DAD8D0";
const MARGIN_COLUMN = "grid grid-cols-[156px_1fr] gap-x-6";
const small: CSSProperties = { fontFamily: "var(--font-sans)", fontSize: 12, lineHeight: 1.5 };

const look: BlockLook = {
  gap: { paragraph: 8, list: 4, table: 8, heading: 8 },
  table: {
    fontSize: 14,
    th: { fontWeight: 600, padding: "4px 0", borderBottom: `1px solid ${INK}` },
    td: { padding: "4px 0", borderBottom: `1px solid ${HAIR}` },
    lastTd: { borderBottom: 0 },
  },
};

function Page({ doc, index, count, children }: { doc: LetterDocument; index: number; count: number; children: ReactNode }) {
  return (
    <PageBox doc={doc} className="font-display" style={{ padding: index === 0 ? "44px 68px 0" : "38px 68px 0", fontSize: 14.5, lineHeight: 1.45, color: INK, fontVariantNumeric: "lining-nums" }}>
      <LogoWatermark doc={doc} />
      <header className="flex items-end justify-between gap-6 pb-3" style={{ borderBottom: `${index === 0 ? 4 : 2}px solid ${INK}` }}>
        {index === 0 ? (
          <LogoOrWordmark doc={doc} maxHeight={48} maxWidth={240} wordmark={<span className="text-[23px] leading-none font-semibold tracking-[-0.01em]">{doc.company.brand}</span>} />
        ) : (
          <span className="text-[16px] leading-none font-semibold">{doc.company.brand}</span>
        )}
        <span className="text-right whitespace-nowrap" style={{ ...small, color: MUTED }}>
          <Runs runs={index === 0 ? doc.dateLine : doc.runningHeader} />
        </span>
      </header>
      <Flow>{children}</Flow>
      <footer className="mt-4 flex items-baseline justify-between gap-4 pt-2" style={{ ...small, marginBottom: 28, borderTop: `1px solid ${INK}`, color: MUTED }}>
        <span>{doc.feeLine}</span>
        <span className="font-semibold whitespace-nowrap" style={{ color: doc.accent }}>
          {index + 1} / {count}
        </span>
      </footer>
    </PageBox>
  );
}

function flow(doc: LetterDocument) {
  const items = standardFlow(doc, {
    look,
    before: [
      {
        id: "title",
        node: (
          <div style={{ paddingTop: 24 }}>
            <p className="font-semibold" style={{ ...small, fontSize: 13, color: doc.accent }}>
              {doc.title.label}
            </p>
            <h1 className="mt-1.5" style={{ fontSize: 50, fontWeight: 300, lineHeight: 1.02, letterSpacing: "-0.025em" }}>
              <Runs runs={doc.title.subject} />
            </h1>
          </div>
        ),
      },
      {
        id: "facts",
        node: (
          <dl className="grid gap-x-5" style={{ marginTop: 18, borderTop: `1px solid ${INK}`, borderBottom: `1px solid ${HAIR}`, padding: "9px 0 11px", gridTemplateColumns: `repeat(${summaryFacts(doc).length}, auto)`, justifyContent: "space-between" }}>
            {summaryFacts(doc).map((fact) => (
              <div key={fact.id}>
                <dt style={{ ...small, color: MUTED }}>{fact.label}</dt>
                <dd className="text-[16.5px] leading-snug font-medium">
                  <Runs runs={fact.short ?? fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        ),
      },
      {
        id: "recipient",
        node: (
          <div className="grid grid-cols-2 gap-7" style={{ ...small, paddingTop: 16 }}>
            <div className="flex flex-col">
              <span style={{ color: MUTED }}>{doc.phrases.confidential}</span>
              <span className="text-[13px] font-semibold">
                <Runs runs={doc.recipient.name} />
              </span>
              <span>{doc.recipient.addressLines.join(", ")}</span>
            </div>
            <div className="flex flex-col" style={{ color: MUTED }}>
              <span className="text-[13px] font-semibold" style={{ color: INK }}>
                {doc.company.legalName}
              </span>
              <span className="text-balance">{doc.company.addressLines.join(", ")}</span>
              <span>{[doc.company.website, doc.company.phone].filter(Boolean).join(" · ")}</span>
              <span>{doc.company.registration}</span>
            </div>
          </div>
        ),
      },
    ],
    opening: { first: 18, rest: 6 },
    section: (section, index): FlowItem[] =>
      section.blocks.map((block, blockIndex) => ({
        id: `${section.key}-${blockIndex}`,
        node: (
          <div style={{ paddingTop: blockIndex > 0 ? 6 : index === 0 ? 18 : 10 }}>
            <div className={MARGIN_COLUMN} style={blockIndex === 0 ? { borderTop: `1px solid ${HAIR}`, paddingTop: 8 } : undefined}>
              {blockIndex === 0 ? (
                <h2 className="text-[16px] leading-[1.2] font-medium" style={{ color: doc.accent }}>
                  {section.title}
                </h2>
              ) : (
                <span />
              )}
              <div>
                <BlockView block={block} look={look} first />
              </div>
            </div>
          </div>
        ),
      })),
    closing: { first: 18, rest: 8 },
    signatures: (
      <div className="grid grid-cols-2 gap-9" style={{ paddingTop: 16 }}>
        {signatureSides(doc).map((side) => (
          <div key={side.heading} className="flex flex-col pt-2" style={{ borderTop: `2px solid ${INK}` }}>
            <span className="grow text-[15px] leading-tight font-medium" style={{ color: doc.accent }}>
              {side.heading}
            </span>
            <span className="relative block h-11" style={{ borderBottom: `1px solid ${INK}` }}>
              {side.mark}
            </span>
            <span className="mt-1.5 font-semibold">{side.name}</span>
            <span style={{ ...small, fontSize: 12.5 }}>{side.second}</span>
            <span className="mt-1" style={{ ...small, color: MUTED }}>
              {side.place}
            </span>
          </div>
        ))}
      </div>
    ),
  });
  // The paragraphs after the greeting are the lead: larger, like a feature's opening.
  return items.map((item) => (/^opening-[1-9]/.test(item.id) ? { ...item, node: <div style={{ fontSize: 17, lineHeight: 1.4 }}>{item.node}</div> } : item));
}

export const editorial: LetterStyle = { key: "editorial", premium: true, Page, flow };
