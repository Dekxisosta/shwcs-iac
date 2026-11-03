"use client";

import { useEffect, useRef, useState } from "react";

/**
 * <img> that removes itself if the source fails to load, so the placeholder
 * behind it shows instead (same behaviour as the original onerror="this.remove()").
 * Renders the <img> directly, because the CSS relies on `.imgph:has(> img)`.
 */
export default function FallbackImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img
      ref={ref}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      {...props}
      onError={() => setFailed(true)}
    />
  );
}
