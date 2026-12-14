import { useState, type ImgHTMLAttributes } from "react";
import { Maximize2 } from "lucide-react";
import { Lightbox } from "./Lightbox";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

/**
 * Image with lazy loading, async decoding and a neutral placeholder if the file
 * fails to load. Pass `priority` for above-the-fold images.
 */
export function Img({ priority = false, zoomable = false, ...props }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; zoomable?: boolean }) {
  const [didError, setDidError] = useState(false);
  const [open, setOpen] = useState(false);
  const { src, alt, style, className, ...rest } = props;

  if (didError) {
    return (
      <div className={`inline-block bg-gray-100 text-center align-middle ${className ?? ""}`} style={style}>
        <div className="flex items-center justify-center w-full h-full">
          <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
        </div>
      </div>
    );
  }

  const img = (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchpriority: "high" } : {})}
      {...rest}
      onError={() => setDidError(true)}
    />
  );

  if (!zoomable || typeof src !== "string") return img;

  // Click / Enter / Space opens the image full screen (Esc or click to close).
  return (
    <>
      <button
        type="button"
        className="zoomable-img"
        onClick={() => setOpen(true)}
        aria-label={`View full screen: ${alt ?? "image"}`}
      >
        {img}
        <i className="zoomable-img__badge" aria-hidden="true">
          <Maximize2 size={15} strokeWidth={2} />
        </i>
      </button>
      <Lightbox src={src} alt={alt ?? ""} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
