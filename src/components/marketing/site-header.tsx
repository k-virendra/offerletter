import Link from "next/link";
import { Wordmark } from "@/components/logo";
import { Button } from "@/components/ui/button";

const LINKS = [
  ["How it works", "/how-it-works"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

/** The public website's top bar. On phones the page links sit on a second row, so nothing hides behind a menu. */
export function SiteHeader() {
  return (
    <header className="border-b border-line-soft bg-white print:hidden">
      <nav aria-label="Main" className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2.5 md:px-6 md:py-3.5">
        <Link href="/" className="mr-auto inline-flex min-h-11 items-center no-underline">
          <Wordmark />
        </Link>
        <div className="flex gap-x-5 max-md:order-last max-md:w-full max-md:justify-between">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center text-[15px] font-medium text-ink-2 hover:text-ink">
              {label}
            </Link>
          ))}
        </div>
        <Link href="/sign-in" className="inline-flex min-h-11 items-center px-1 text-[15px] font-semibold text-evergreen-600">
          Sign in
        </Link>
        <Button asChild className="max-sm:hidden">
          <Link href="/sign-in?next=/website/new" className="no-underline">
            Get your website
          </Link>
        </Button>
      </nav>
    </header>
  );
}
