import { ImageOverlayCardProps } from "../../types/common";
import OverlayContent from "./OverlayContent";
  
  export default function ImageOverlayCard({
    title,
    ctaText,
    imageUrl,
    className,
    description,
  }: ImageOverlayCardProps) {
    return (
      <div
        className={`relative h-[484px] md:h-[568px] w-full overflow-hidden bg-cover bg-center ${className}`}
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
  
        <OverlayContent title={title} description={description} ctaText={ctaText} />
      </div>
    );
  }
  