"use client";

import type { CSSProperties, ReactNode } from "react";
import { shadeOf } from "@/lib/color";
import type { LetterDocument } from "@/lib/letter/types";
import { Flow, GOLD, INK, LogoOrWordmark, LogoWatermark, MUTED, PageBox, PageLabel, RULE, Runs, sectionItems, signatureSides, standardFlow, summaryFacts, type BlockLook, type LetterStyle } from "./kit";

// Prestige: a deep header in a dark shade of the accent, a gold line, and the offer's key facts underneath.

const display: CSSProperties = { fontFamily: "var(--font-playfair)", fontVariantNumeric: "lining-nums" };
const caps: CSSProperties = { fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" };
/** Gold that reads as text on the dark header (it's too light for white paper). */
const GOLD_TEXT = "#E3CD9F";

const look = (doc: LetterDocument): BlockLook => ({
  gap: { paragraph: 8, list: 4, table: 9, heading: 8 },
  table: { fontSize: 13, head: { background: doc.tint }, th: { padding: "5px 12px" }, td: { padding: "5px 12px" } },
});

/** Fine rings cut off by the header's corner. */
function Rings() {
  return (
    <svg aria-hidden className="absolute top-0 right-0" width="340" height="230" viewBox="0 0 340 230" fill="none">
      {[60, 92, 124, 156, 188, 220].map((radius) => (
        <circle key={radius} cx="300" cy="36" r={radius} stroke="#FFFFFF" strokeOpacity="0.09" />
      ))}
      <circle cx="300" cy="36" r="140" stroke={GOLD} strokeOpacity="0.55" />
    </svg>
  );
}

function Page({ doc, index, count, children }: { doc: LetterDocument; index: number; count: number; children: ReactNode }) {
  const deep = shadeOf(doc.accent);
  const facts = summaryFacts(doc);
  return (
    <PageBox doc={doc} className="font-sans" style={{ fontSize: 13.5, lineHeight: 1.52, color: INK }}>
      <LogoWatermark doc={doc} />
      {index === 0 ? (
        <>
          <header className="relative shrink-0 overflow-hidden text-white" style={{ background: deep, padding: "34px 68px 26px", borderBottom: `3px solid ${GOLD}` }}>
            <Rings />
            <div className="relative flex items-start justify-between gap-6">
              {doc.company.logo ? (
                <span className="inline-flex rounded-[3px] bg-white p-2">
                  <LogoOrWordmark doc={doc} maxHeight={44} maxWidth={200} wordmark={null} />
                </span>
              ) : (
                <span className="text-[17px] leading-tight font-semibold tracking-[0.14em]" style={display}>
                  {doc.company.wordmark}
                </span>
              )}
              <span className="pt-0.5 text-right text-[12.5px] whitespace-nowrap">
                <Runs runs={doc.dateLine} />
              </span>
            </div>
            <p className="relative" style={{ ...caps, color: GOLD_TEXT, paddingTop: 26 }}>
              {doc.title.label}
            </p>
            <h1 className="relative mt-1.5 max-w-[560px] text-[34px] leading-[1.15]" style={{ ...display, fontWeight: 500 }}>
              <Runs runs={doc.title.subject} />
            </h1>
          </header>
          <dl className="grid shrink-0" style={{ background: doc.tint, padding: "13px 68px 14px", gridTemplateColumns: `repeat(${facts.length}, auto)`, justifyContent: "space-between" }}>
            {facts.map((fact) => (
              <div key={fact.id}>
                <dt className="text-[12px]" style={{ color: MUTED }}>
                  {fact.label}
                </dt>
                <dd className="text-[15px] font-semibold" style={{ color: deep }}>
                  <Runs runs={fact.short ?? fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <header className="flex shrink-0 items-center justify-between gap-4 text-white" style={{ background: deep, padding: "13px 68px", borderBottom: `2px solid ${GOLD}` }}>
          <span className="text-[13px] font-semibold tracking-[0.12em]" style={display}>
            {doc.company.wordmark}
          </span>
          <span className="text-[12px]">
            <Runs runs={doc.runningHeader} />
          </span>
        </header>
      )}
      <div className="flex min-h-0 flex-1 flex-col" style={{ padding: index === 0 ? "24px 68px 0" : "8px 68px 0" }}>
        <Flow>{children}</Flow>
        <footer className="mt-4 flex justify-between gap-4 pt-2 text-[12px]" style={{ marginBottom: 28, borderTop: `1px solid ${GOLD}`, color: MUTED }}>
          <span>{doc.feeLine}</span>
          <span className="whitespace-nowrap">
            <PageLabel doc={doc} index={index} count={count} />
          </span>
        </footer>
      </div>
    </PageBox>
  );
}

function flow(doc: LetterDocument) {
  const blockLook = look(doc);
  const deep = shadeOf(doc.accent);
  return standardFlow(doc, {
    look: blockLook,
    before: [
      {
        id: "recipient",
        node: (
          <div className="grid grid-cols-2 gap-8 text-[13px]">
            <div className="flex flex-col">
              <span style={{ ...caps, color: MUTED }}>{doc.phrases.confidential}</span>
              <span className="mt-1 text-[14px] font-semibold">
                <Runs runs={doc.recipient.name} />
              </span>
              {doc.recipient.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="flex flex-col text-right" style={{ color: MUTED }}>
              <span className="font-semibold" style={{ color: INK }}>
                {doc.company.legalName}
              </span>
              <span>{doc.company.addressLines.join(", ")}</span>
              <span>{[doc.company.website, doc.company.phone].filter(Boolean).join(" · ")}</span>
              <span>{doc.company.registration}</span>
            </div>
          </div>
        ),
      },
    ],
    opening: { first: 22, rest: 8 },
    section: (section, index) =>
      sectionItems(section, blockLook, {
        head: (first) => (
          <div style={{ paddingTop: index === 0 ? 17 : 14 }}>
            <h2 className="flex items-center gap-3 text-[17px] leading-tight" style={{ ...display, fontWeight: 600, color: deep }}>
              <span aria-hidden className="h-[2px] w-5 shrink-0" style={{ background: GOLD }} />
              {section.title}
            </h2>
            <div style={{ paddingTop: 3 }}>{first}</div>
          </div>
        ),
        more: (block) => block,
      }),
    closing: { first: 18, rest: 10 },
    signatures: (
      <div className="grid grid-cols-2 gap-5" style={{ paddingTop: 18 }}>
        {signatureSides(doc).map((side) => (
          <div key={side.heading} className="flex flex-col" style={{ border: `1px solid ${RULE}`, borderTop: `3px solid ${deep}`, padding: "12px 18px 14px" }}>
            <span className="grow text-[14.5px] leading-tight" style={{ ...display, fontWeight: 600, color: deep }}>
              {side.heading}
            </span>
            <span className="relative block h-[46px]" style={{ borderBottom: `1px solid ${INK}` }}>
              {side.mark}
            </span>
            <span className="mt-1.5 font-semibold">{side.name}</span>
            <span>{side.second}</span>
            <span className="mt-1 text-[12px]" style={{ color: MUTED }}>
              {side.place}
            </span>
          </div>
        ))}
      </div>
    ),
  });
}

export const prestige: LetterStyle = { key: "prestige", premium: true, Page, flow };
