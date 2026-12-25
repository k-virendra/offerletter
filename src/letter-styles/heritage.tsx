"use client";

import type { CSSProperties, ReactNode } from "react";
import { companyInitials } from "@/lib/companies/format";
import type { LetterDocument } from "@/lib/letter/types";
import { Flow, GOLD, INK, LogoOrWordmark, LogoWatermark, MUTED, PageBox, PageLabel, Runs, sectionItems, signatureSides, standardFlow, type BlockLook, type LetterStyle } from "./kit";

// Heritage: engraved stationery. A double frame with set-in corners, a monogram and centred titles.

const display: CSSProperties = { fontFamily: "var(--font-cormorant)", fontVariantNumeric: "lining-nums" };
const caps: CSSProperties = { fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: MUTED };

const look = (doc: LetterDocument): BlockLook => ({
  gap: { paragraph: 8, list: 4, table: 6, heading: 8 },
  table: { fontSize: 13, th: { padding: "4px 0", borderBottom: `1px solid ${GOLD}`, color: doc.accent }, td: { padding: "4px 0", borderBottom: "1px solid #E9E2D3" } },
});

function Frame({ doc }: { doc: LetterDocument }) {
  const corner = (position: CSSProperties) => <span className="absolute size-[15px] bg-white" style={{ ...position, border: `1px solid ${doc.accent}` }} />;
  return (
    <div aria-hidden className="pointer-events-none absolute" style={{ inset: 24, border: `1px solid ${doc.accent}` }}>
      <div className="absolute" style={{ inset: 4, border: `1px solid ${GOLD}` }} />
      {corner({ top: -1, left: -1 })}
      {corner({ top: -1, right: -1 })}
      {corner({ bottom: -1, left: -1 })}
      {corner({ bottom: -1, right: -1 })}
    </div>
  );
}

function Ornament({ doc, width }: { doc: LetterDocument; width: number }) {
  const line = <span className="h-px flex-1" style={{ background: GOLD }} />;
  return (
    <div aria-hidden className="mx-auto flex items-center gap-2.5" style={{ width }}>
      {line}
      <span className="size-[7px] rotate-45" style={{ background: doc.accent }} />
      {line}
    </div>
  );
}

function Monogram({ doc }: { doc: LetterDocument }) {
  return (
    <div aria-hidden className="flex size-[66px] items-center justify-center rounded-full p-[3px]" style={{ border: `1px solid ${doc.accent}` }}>
      <div className="flex size-full items-center justify-center rounded-full" style={{ border: `1px solid ${GOLD}` }}>
        <span className="text-[27px] leading-none font-semibold tracking-[0.04em]" style={{ ...display, color: doc.accent }}>
          {companyInitials(doc.company.brand)}
        </span>
      </div>
    </div>
  );
}

function Page({ doc, index, count, children }: { doc: LetterDocument; index: number; count: number; children: ReactNode }) {
  const contact = [doc.company.website, doc.company.phone, doc.company.registration].filter(Boolean).join("  ·  ");
  return (
    <PageBox doc={doc} className="font-serif" style={{ padding: index === 0 ? "50px 84px 0" : "50px 84px 0", fontSize: 13.5, lineHeight: 1.5, color: INK }}>
      <LogoWatermark doc={doc} />
      <Frame doc={doc} />
      {index === 0 ? (
        <header className="flex flex-col items-center text-center">
          <LogoOrWordmark doc={doc} maxHeight={66} maxWidth={260} wordmark={<Monogram doc={doc} />} />
          <div className="mt-3 text-[25px] leading-tight font-semibold tracking-[0.1em]" style={{ ...display, color: doc.accent }}>
            {doc.company.wordmark}
          </div>
          <div className="mt-2 text-[12px] leading-relaxed" style={{ color: MUTED }}>
            {[doc.company.legalName, ...doc.company.addressLines].join(", ")}
            <br />
            {contact}
          </div>
          <div className="mt-3 self-stretch">
            <Ornament doc={doc} width={240} />
          </div>
        </header>
      ) : (
        <header className="flex flex-col gap-2.5">
          <div className="flex w-full items-baseline justify-between gap-4">
            <span className="text-[15px] font-semibold tracking-[0.1em]" style={{ ...display, color: doc.accent }}>
              {doc.company.wordmark}
            </span>
            <span className="text-right text-[12px]" style={{ color: MUTED }}>
              <Runs runs={doc.runningHeader} />
            </span>
          </div>
          <span aria-hidden className="h-px w-full" style={{ background: GOLD }} />
        </header>
      )}
      <Flow>{children}</Flow>
      <footer className="mt-4 flex justify-between gap-4 pt-2 text-[12px]" style={{ marginBottom: 46, borderTop: `1px solid ${GOLD}`, color: MUTED }}>
        <span>{doc.feeLine}</span>
        <span className="whitespace-nowrap">
          <PageLabel doc={doc} index={index} count={count} />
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
        id: "recipient",
        node: (
          <div className="flex items-start justify-between gap-6" style={{ paddingTop: 18 }}>
            <div className="flex flex-col">
              <span style={caps}>{doc.phrases.confidential}</span>
              <span className="mt-1 font-semibold">
                <Runs runs={doc.recipient.name} />
              </span>
              {doc.recipient.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="text-right">
              <Runs runs={doc.dateLine} />
            </div>
          </div>
        ),
      },
      {
        id: "title",
        node: (
          <div className="text-center" style={{ paddingTop: 16 }}>
            <p style={caps}>{doc.title.label}</p>
            <h1 className="mt-1 text-[33px] leading-[1.12] font-medium italic" style={{ ...display, color: doc.accent }}>
              <Runs runs={doc.title.subject} />
            </h1>
          </div>
        ),
      },
    ],
    opening: { first: 14, rest: 8 },
    section: (section, index) =>
      sectionItems(section, blockLook, {
        head: (first) => (
          <div style={{ paddingTop: index === 0 ? 16 : 14 }}>
            <div className="flex items-center gap-3">
              <h2 className="text-[19px] leading-tight font-semibold" style={{ ...display, color: doc.accent }}>
                {section.title}
              </h2>
              <span aria-hidden className="h-px min-w-6 flex-1" style={{ background: "#E4D9C2" }} />
            </div>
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
            <span className="grow text-[16px] leading-tight font-semibold" style={{ ...display, color: doc.accent }}>
              {side.heading}
            </span>
            <span className="relative block h-12" style={{ borderBottom: `1px solid ${INK}` }}>
              {side.mark}
            </span>
            <span className="mt-1.5 font-semibold">{side.name}</span>
            <span className="text-[13px]">{side.second}</span>
            <span className="mt-1 text-[12px]" style={{ color: MUTED }}>
              {side.place}
            </span>
          </div>
        ))}
      </div>
    ),
  });
}

export const heritage: LetterStyle = { key: "heritage", premium: true, Page, flow };
