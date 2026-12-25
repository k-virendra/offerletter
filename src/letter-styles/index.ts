import { atelier } from "./atelier";
import { bold } from "./bold";
import { classic } from "./classic";
import { editorial } from "./editorial";
import { executive } from "./executive";
import { heritage } from "./heritage";
import { horizon } from "./horizon";
import type { LetterStyle } from "./kit";
import { minimal } from "./minimal";
import { modern } from "./modern";
import { prestige } from "./prestige";

// Letter layouts by templates.key. A style in the database without a layout here falls back to Classic.
const STYLES: Record<string, LetterStyle> = { classic, modern, minimal, executive, bold, heritage, prestige, editorial, atelier, horizon };

export function letterStyle(key: string): LetterStyle {
  return STYLES[key] ?? classic;
}

export const isPremiumStyle = (key: string) => STYLES[key]?.premium === true;

export const STYLE_KEYS = Object.keys(STYLES);
