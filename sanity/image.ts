import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

export function imageUrl(source: SanityImageSource, width: number, height: number) {
  return sizedImage(source, width, height).url();
}

/** In a fixed format, for `ImageResponse`, which can't read every format an editor may upload. */
export function imageUrlAs(
  format: "jpg" | "png",
  source: SanityImageSource,
  width: number,
  height: number,
) {
  return sizedImage(source, width, height).format(format).url();
}

function sizedImage(source: SanityImageSource, width: number, height: number) {
  return builder.image(source).width(width).height(height).fit("crop");
}
