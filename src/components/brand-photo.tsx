import type { ImgHTMLAttributes } from "react";

export const BRAND_PHOTOS = {
  "s1-upit": { width: 1080, height: 1350, widths: [480, 800, 1080] },
  "s2-vlasnistvo": { width: 1080, height: 1350, widths: [480, 800, 1080] },
  "s3-video": { width: 1500, height: 1000, widths: [480, 800, 1500] },
  "s4-oglasi": { width: 1500, height: 1000, widths: [480, 800, 1500] },
  "s5-kontakt": { width: 1600, height: 1000, widths: [480, 800, 1600] },
} as const;

export type BrandPhotoName = keyof typeof BRAND_PHOTOS;

type Props = {
  name: BrandPhotoName;
  alt: string;
  className?: string;
  sizes?: string;
} & Pick<ImgHTMLAttributes<HTMLImageElement>, "loading" | "fetchPriority">;

function srcSet(name: BrandPhotoName, ext: "avif" | "webp"): string {
  const { width, widths } = BRAND_PHOTOS[name];
  return widths
    .map((w) => {
      const file = w === width ? `/img/brand/${name}.${ext}` : `/img/brand/${name}-${w}.${ext}`;
      return `${file} ${w}w`;
    })
    .join(", ");
}

/** Brand stills. AVIF + WebP with JPG fallback; rendered width capped at 800px in CSS. */
export function BrandPhoto({ name, alt, className, sizes, loading, fetchPriority }: Props) {
  const { width, height } = BRAND_PHOTOS[name];
  const sz = sizes ?? "(max-width: 800px) 100vw, 800px";
  const jpg = `/img/brand/${name}.jpg`;
  return (
    <picture className={["brand-shot", className].filter(Boolean).join(" ")} data-credit="AI-generated">
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sz} />
      <source type="image/webp" srcSet={srcSet(name, "webp")} sizes={sz} />
      <img
        src={jpg}
        alt={alt}
        width={width}
        height={height}
        sizes={sz}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={fetchPriority === "high" ? "sync" : "async"}
      />
    </picture>
  );
}
