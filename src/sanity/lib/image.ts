import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function resolveImageUrl(
  source: SanityImageSource | string | null | undefined,
  options?: { width?: number; height?: number; quality?: number }
): string | null {
  if (!source) return null;
  if (typeof source === "string") return source;
  if (typeof source !== "object") return null;

  // Draft image objects can exist before an asset is uploaded (e.g. {_key, _type: "image"}).
  if (!("asset" in source) || !source.asset) {
    return null;
  }

  try {
    let img = urlFor(source).auto("format").quality(options?.quality ?? 85);
    if (options?.width) img = img.width(options.width);
    if (options?.height) img = img.height(options.height);
    return img.url();
  } catch {
    return null;
  }
}
