"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface ImageWithFallbackProps extends ImageProps {
  fallbackSrc?: string;
}

export function ImageWithFallback({
  src,
  alt,
  width,
  height,
  fallbackSrc,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const w = typeof width === "number" ? width : 400;
  const h = typeof height === "number" ? height : 300;

  const showPlaceholder =
    hasError && (!fallbackSrc || fallbackFailed);

  if (showPlaceholder) {
    return (
      <div
        className={cn(
          "bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-primary-600 text-sm",
          className
        )}
        style={{ width: w, height: h, minWidth: w, minHeight: h }}
      >
        {alt}
      </div>
    );
  }

  const currentSrc = hasError && fallbackSrc ? fallbackSrc : src;

  return (
    <Image
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() =>
        hasError && fallbackSrc ? setFallbackFailed(true) : setHasError(true)
      }
      {...props}
    />
  );
}
