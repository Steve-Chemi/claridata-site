import photos from "@/lib/data/photos.json";

export type PhotoName = keyof typeof photos;

/**
 * Photo du site, en AVIF avec repli WebP. Les déclinaisons sont produites à l'avance par
 * scripts/generate-images.mjs : aucun service de redimensionnement n'est sollicité en ligne.
 */
export function Photo({
  name,
  sizes = "100vw",
  eager = false,
  className,
  alt = "",
}: {
  name: PhotoName;
  sizes?: string;
  /** Image visible dès l'arrivée sur la page. */
  eager?: boolean;
  className?: string;
  alt?: string;
}) {
  const { width, height, widths } = photos[name];
  const set = (ext: string) => widths.map((w) => `/images/site/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`/images/site/${name}-${widths[widths.length - 1]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
