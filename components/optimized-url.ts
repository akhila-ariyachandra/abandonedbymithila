import { getImageProps, type StaticImageData } from "next/image";

/** One optimized file for CSS to use, sharp enough for a picture shown `width` pixels wide at 2x. */
export function optimizedUrl(picture: StaticImageData, width: number) {
  return getImageProps({ src: picture, alt: "", width }).props.src;
}
