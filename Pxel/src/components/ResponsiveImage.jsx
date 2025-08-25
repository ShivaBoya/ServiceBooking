import React from "react";

/**
 * ResponsiveImage
 * - sources: [{ srcSet, media }]
 * - src: fallback
 * - aspect: Tailwind aspect utility like "aspect-[16/9]" (optional)
 */
export default function ResponsiveImage({ sources = [], src, alt, className = "", aspect = "" }) {
  return (
    <picture className={`block ${aspect}`}>
      {sources.map((s, i) => (
        <source key={i} srcSet={s.srcSet} media={s.media} />
      ))}
      <img
        src={src}
        alt={alt}
        draggable="false"
        className={`block w-full h-auto ${className}`}
        loading="eager"
      />
    </picture>
  );
}
