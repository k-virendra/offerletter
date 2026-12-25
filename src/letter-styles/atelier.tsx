"use client";

import type { CSSProperties, ReactNode } from "react";
import { companyInitials } from "@/lib/companies/format";
import type { LetterDocument } from "@/lib/letter/types";
import { Flow, INK, LogoOrWordmark, LogoWatermark, MUTED, PageBox, PageLabel, RULE, Runs, sectionItems, signatureSides, standardFlow, type BlockLook, type LetterStyle } from "./kit";

// Atelier: a coloured spine carrying the company's name, a large pale monogram and airy geometric lettering.

const geometric: CSSProperties = { fontFamily: "var(--font-jost)" };
const SPINE = { first: 52, rest: 18 };

const look = (doc: LetterDocument): BlockLook => ({
  gap: { paragraph: 8, list: 4, table: 6, heading: 8 },
  table: { fontSize: 13, th: { ...geometric, fontWeight: 500, padding: "5px 0", borderBottom: `1px solid ${doc.accent}` }, td: { padding: "5px 0", borderBottom: `1px solid ${RULE}` } },
});

function Spine({ doc, first }: { doc: LetterDocument; first: boolean }) {
  // The name runs up the spine; very long ones get smaller so they aren't cut off.
  const size = Math.min(15, Math.floor(1100 / Math.max(doc.company.wordmark.length, 1)));
  return (
    <div aria-hidden className="absolute inset-y-0 left-0 flex items-end justify-center" style={{ width: first ? SPINE.first : SPINE.rest, background: doc.accent, paddingBottom: 40 }}>
      {first ? (
        <span className="rotate-180 whitespace-nowrap text-white" style={{ ...geometric, writingMode: "vertical-rl", fontSize: size, fontWeight: 500, letterSpacing: "0.26em" }}>
          {doc.company.wordmark}
        </span>
      ) : null}
    </div>
  );
}

function Page({ doc, index, count, children }: { doc: LetterDocument; index: number; count: number; children: ReactNode }) {
  const first = index === 0;
  return (
    <PageBox doc={doc} className="font-sans" style={{ padding: first ? "50px 64px 0 112px" : "42px 64px 0 78px", fontSize: 13.5, lineHeight: 1.52, color: INK }}>
      <LogoWatermark doc={doc} left={first ? SPINE.first : SPINE.rest} />
      <Spine doc={doc} first={first} />
      {first ? (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute leading-none whitespace-nowrap select-none"
            style={{ ...geometric, top: -26, right: 34, fontSize: 250, fontWeight: 300, letterSpacing: "-0.06em", color: doc.tint }}
          >
            {companyInitials(doc.company.brand)}
          </span>
          <header className="relative max-w-[330px]">
            <LogoOrWordmark
              doc={doc}
              maxHeight={56}
              maxWidth={230}
              wordmark={
                <span className="text-[22px] leading-tight font-medium" style={{ ...geometric, color: doc.accent }}>
                  {doc.company.brand}
                </span>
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
        </>
      ) : (
        <header className="flex items-baseline justify-between gap-4 pb-2.5" style={{ borderBottom: `1px solid ${RULE}` }}>
          <span className="text-[14px] font-medium" style={{ ...geometric, color: doc.accent }}>
            {doc.company.brand}
          </span>
          <span className="text-[12px]" style={{ color: MUTED }}>
            <Runs runs={doc.runningHeader} />
          </span>
        </header>
      )}
      <Flow>{children}</Flow>
      <footer className="mt-4 flex justify-between gap-4 text-[12px]" style={{ marginBottom: 32, color: MUTED }}>
        <span>{doc.feeLine}</span>
        <span className="whitespace-nowrap">
          <PageLabel doc={doc} index={index} count={count} number={(n) => <strong style={{ color: doc.accent }}>{n}</strong>} />
        </span>
      </footer>
    </PageBox>
  );
}

function flow(doc: LetterDocument) {
  const blockLook = look(doc);
  return standardFlow(doc, {
    look: blockLook,
    before: [
      {
        id: "title",
        node: (
          <div className="relative" style={{ paddingTop: 34 }}>
            <h1 className="text-[38px] leading-[1.08] tracking-[-0.015em]" style={{ ...geometric, fontWeight: 300 }}>
              <Runs runs={doc.title.subject} />
            </h1>
            <p className="mt-2 text-[16px]" style={{ ...geometric, color: doc.accent }}>
              {doc.title.label}
            </p>
          </div>
        ),
      },
      {
        id: "recipient",
        node: (
          <div className="flex items-start justify-between gap-6" style={{ paddingTop: 20 }}>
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
    ],
    opening: { first: 18, rest: 8 },
    section: (section, index) =>
      sectionItems(section, blockLook, {
        head: (first) => (
          <div style={{ paddingTop: index === 0 ? 17 : 14 }}>
            <h2 className="text-[17px] leading-tight" style={{ ...geometric, fontWeight: 500, color: doc.accent }}>
              {section.title}
            </h2>
            <div style={{ paddingTop: 3 }}>{first}</div>
          </div>
        ),
        more: (block) => block,
      }),
    closing: { first: 18, rest: 10 },
    signatures: (
      <div className="grid grid-cols-2 gap-10" style={{ paddingTop: 18 }}>
        {signatureSides(doc).map((side) => (
          <div key={side.heading} className="flex flex-col">
            <span className="grow text-[15px] leading-tight" style={{ ...geometric, fontWeight: 500, color: doc.accent }}>
              {side.heading}
            </span>
            <span className="relative block h-12" style={{ borderBottom: `1px solid ${doc.accent}` }}>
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

export const atelier: LetterStyle = { key: "atelier", premium: true, Page, flow };
