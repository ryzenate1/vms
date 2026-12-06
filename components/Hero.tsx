import { Picture } from "./Picture";
import { Words } from "./Words";
import type { PhotoKey } from "@/lib/media";

/**
 * Full-bleed photo that fades into the page. Copy sits on the scrim, bottom-left.
 * The image is never faded in from transparent: it paints immediately (LCP); only the words animate.
 */
export function Hero({
  image, title, children, small = false, titleId = "hero-h", imageClass = "",
}: {
  image: PhotoKey; title: string; children?: React.ReactNode; small?: boolean; titleId?: string; imageClass?: string;
}) {
  return (
    <section className={`hero ${small ? "hero-sm" : ""}`} aria-labelledby={titleId}>
      <div className="hero-media">
        <Picture id={image} priority artDirect sizes="100vw" className={imageClass} />
      </div>
      <div className="hero-scrim" />
      <div className="wrap pb-24 pt-28 md:pb-20">
        <h1 id={titleId} className={small ? "h1 max-w-[16ch]" : "display max-w-[12ch] md:max-w-[11ch]"}>
          <Words text={title} />
        </h1>
        <div className="mt-6 max-w-[34rem]">{children}</div>
      </div>
    </section>
  );
}
