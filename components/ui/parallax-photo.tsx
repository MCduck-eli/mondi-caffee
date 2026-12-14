import Image from "next/image";
import { Parallax } from "./parallax";

type ParallaxPhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
};

export function ParallaxPhoto({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "",
}: ParallaxPhotoProps) {
  return (
    <Parallax
      className={`relative overflow-hidden ${className}`}
      innerClassName="absolute inset-x-0 -inset-y-[10%]"
    >
      <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${imageClassName}`} />
    </Parallax>
  );
}
