import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/** A picture of the product in a plain frame. Pictures use made-up sample data, and the caption says so. */
export function Shot({ src, alt, caption, sizes, className, eager }: { src: StaticImageData; alt: string; caption?: string; sizes: string; className?: string; eager?: boolean }) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
        <Image src={src} alt={alt} sizes={sizes} placeholder="blur" loading={eager ? "eager" : "lazy"} className="block h-auto w-full" />
      </div>
      {caption ? <figcaption className="mt-2 text-[13px] text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
