export function resolvePdfImageSrc(src: string | undefined) {
  if (!src?.startsWith("/")) {
    return src;
  }

  if (typeof window === "undefined") {
    return src;
  }

  return `${window.location.origin}${src}`;
}
