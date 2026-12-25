"use client";

import type { ReactNode } from "react";
import { shadeOf } from "@/lib/color";
import type { LetterDocument } from "@/lib/letter/types";
import { Flow, GOLD, INK, LogoOrWordmark, LogoWatermark, MUTED, PageBox, PageLabel, PAPER, Runs, sectionItems, signatureSides, standardFlow, summaryFacts, type BlockLook, type LetterStyle } from "./kit";

// Horizon: angled planes of colour in opposite corners, and the offer's key facts on a tinted card.

const look = (doc: LetterDocument): BlockLook => ({
  gap: { paragraph: 8, list: 4, table: 9, heading: 8 },
  table: { fontSize: 13, th: { fontWeight: 600, padding: "5px 0", borderBottom: `2px solid ${doc.accent}` }, td: { padding: "5px 0" } },
});

/** Planes in the top right and bottom left corners: large on page 1, a small echo on later pages. */
function Planes({ doc, first }: { doc: LetterDocument; first: boolean }) {
  const { width, height } = PAPER[doc.paperSize];
  const deep = shadeOf(doc.accent, 0.55);
  const size = first ? 1 : 0.36;
  const x = (value: number) => width - value * size;
  const y = (value: number) => value * size;
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polygon points={`${x(404)},0 ${width},0 ${width},${y(268)}`} fill={doc.tint} />
      <polygon points={`${x(312)},0 ${width},0 ${width},${y(206)}`} fill={doc.accent} />
      <polygon points={`${x(196)},0 ${width},0 ${width},${y(130)}`} fill={deep} />
      <line x1={x(338)} y1={0} x2={width} y2={y(224)} stroke={GOLD} strokeWidth={first ? 2 : 1.5} />
      <polygon points={`0,${height - 66 * (first ? 1 : 0.7)} 0,${height} ${100 * (first ? 1 : 0.7)},${height}`} fill={doc.accent} />
      <polygon points={`0,${height - 34 * (first ? 1 : 0.7)} 0,${height} ${52 * (first ? 1 : 0.7)},${height}`} fill={deep} />
    </svg>
  );
}

function Page({ doc, index, count, children }: { doc: LetterDocument; index: number; count: number; children: ReactNode }) {
  const first = index === 0;
  return (
    <PageBox doc={doc} className="font-sans" style={{ padding: first ? "52px 72px 0" : "44px 72px 0", fontSize: 13.5, lineHeight: 1.52, color: INK }}>
      <LogoWatermark doc={doc} />
      <Planes doc={doc} first={first} />
      {first ? (
        <header className="relative max-w-[380px]">
          <LogoOrWordmark
            doc={doc}
            maxHeight={56}
            maxWidth={260}
            wordmark={
              <div className="text-[22px] leading-tight font-bold tracking-[-0.01em]" style={{ color: doc.accent }}>
                {doc.company.brand}
              </div>
            }
          />
          <div className="mt-2 text-[12px] leading-normal text-balance" style={{ color: MUTED }}>
            {doc.company.legalName}
            <br />
            {doc.company.addressLines.join(", ")}
            <br />
            {[doc.company.website, doc.company.phone, doc.company.registration].filter(Boolean).join(" · ")}
          </div>
        </header>
      ) : (
        <header className="relative flex items-baseline gap-4 pr-20">
          <span className="text-[13px] font-bold" style={{ color: doc.accent }}>
            {doc.company.brand}
          </span>
          <span className="text-[12px]" style={{ color: MUTED }}>
            <Runs runs={doc.runningHeader} />
          </span>
        </header>
      )}
      <Flow>{children}</Flow>
      <footer className="relative mt-4 flex justify-end gap-6 text-[12px]" style={{ marginBottom: 30, color: MUTED }}>
        <span className="text-right">{doc.feeLine}</span>
        <span className="font-semibold whitespace-nowrap" style={{ color: INK }}>
          <PageLabel doc={doc} index={index} count={count} />
        </span>
      </footer>
    </PageBox>
  );
}

function flow(doc: LetterDocument) {
  const blockLook = look(doc);
  const facts = summaryFacts(doc);
  return standardFlow(doc, {
    look: blockLook,
    before: [
      {
        id: "title",
        node: (
          <div className="relative" style={{ paddingTop: 38 }}>
            <p className="text-[14px] font-semibold" style={{ color: doc.accent }}>
              {doc.title.label}
            </p>
            <h1 className="mt-0.5 max-w-[560px] text-[32px] leading-[1.12] font-bold tracking-[-0.02em]">
              <Runs runs={doc.title.subject} />
            </h1>
          </div>
        ),
      },
      {
        id: "recipient",
        node: (
          <div className="flex items-start justify-between gap-6" style={{ paddingTop: 18 }}>
            <div className="flex flex-col">
              <span className="font-semibold">
                <Runs runs={doc.recipient.name} />
              </span>
              {doc.recipient.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="flex flex-col text-right">
              <span>
                <Runs runs={doc.dateLine} />
              </span>
              <span style={{ color: MUTED }}>{doc.phrases.confidential}</span>
            </div>
          </div>
        ),
      },
      {
        id: "facts",
        node: (
          <div style={{ paddingTop: 20 }}>
            <dl className="grid rounded-lg" style={{ background: doc.tint, padding: "13px 20px 14px", gridTemplateColumns: `repeat(${facts.length}, auto)`, justifyContent: "space-between" }}>
              {facts.map((fact) => (
                <div key={fact.id}>
                  <dt className="text-[12px]" style={{ color: MUTED }}>
                    {fact.label}
                  </dt>
                  <dd className="text-[16px] leading-snug font-bold" style={{ color: doc.accent }}>
                    <Runs runs={fact.short ?? fact.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ),
      },
    ],
    opening: { first: 20, rest: 8 },
    section: (section, index) =>
      sectionItems(section, blockLook, {
        head: (first) => (
          <div style={{ paddingTop: index === 0 ? 17 : 14 }}>
            <h2 className="text-[15.5px] leading-tight font-bold" style={{ color: doc.accent }}>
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
          <div key={side.heading} className="flex flex-col rounded-lg" style={{ background: doc.tint, padding: "14px 18px 15px" }}>
            <span className="grow leading-tight font-bold" style={{ color: doc.accent }}>
              {side.heading}
            </span>
            <span className="relative block h-11" style={{ borderBottom: `1px solid ${INK}` }}>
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

export const horizon: LetterStyle = { key: "horizon", premium: true, Page, flow };
