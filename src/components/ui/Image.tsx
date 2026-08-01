import { useState, type ImgHTMLAttributes } from "react";
import { Icon } from "./Icon";

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Material Symbols icon name shown inside the placeholder when the image fails to load or has no src. */
  fallbackIcon?: string;
}

/**
 * Drop-in replacement for <img> that shows a neutral, on-brand placeholder
 * (instead of a broken-image icon) whenever the source is missing or fails
 * to load - e.g. flaky network, dead demo-data URL, etc.
 */
export function Image({ src, alt, className = "", fallbackIcon = "restaurant", ...rest }: ImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`flex items-center justify-center bg-surface-container-low text-outline-variant ${className}`}
        role="img"
        aria-label={alt}
      >
        <Icon name={fallbackIcon} size={28} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
