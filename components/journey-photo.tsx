import { assetPath } from "@/lib/asset";
import type { SiteImage } from "@/data/images";

type JourneyPhotoProps = {
  image: SiteImage;
  className?: string;
};

export function JourneyPhoto({ image, className = "h-40" }: JourneyPhotoProps) {
  return (
    <div
      role="img"
      aria-label={image.alt}
      className={`w-full bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(${assetPath(image.src)})` }}
    />
  );
}
