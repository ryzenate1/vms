import { photos, type Photo, type PhotoKey } from "@/lib/media";

type Props = {
  id: PhotoKey;
  sizes: string;
  /** Hero/LCP image only: eager + high fetch priority. Everything else lazy-loads. */
  priority?: boolean;
  className?: string;
  /** Override the default aspect-ratio crop, e.g. "4 / 5". Omit to keep the native ratio. */
  ratio?: string;
  alt?: string;
  /** Hero only: use the pre-cropped portrait variant below 768px. Tiles/lightbox always show the full photo. */
  artDirect?: boolean;
};

/** Responsive <img> over pre-generated WebP. Static HTML, no JS, no layout shift. */
export function Picture({ id, sizes, priority, className, ratio, alt, artDirect }: Props) {
  const p: Photo = photos[id];
  const srcSet = p.widths.map((w) => `/media/${p.name}-${w}.webp ${w}w`).join(", ");
  const src = `/media/${p.name}-${p.widths.includes(1200) ? 1200 : p.widths[p.widths.length - 1]}.webp`;
  const mobile = artDirect && p.mobile
    ? p.mobile.widths.map((w) => `/media/${p.name}-m-${w}.webp ${w}w`).join(", ")
    : null;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={{ objectPosition: p.focal, ...(ratio ? { aspectRatio: ratio } : {}) }}
    />
  );
  return mobile ? (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobile} sizes="100vw" />
      {img}
    </picture>
  ) : (
    img
  );
}
