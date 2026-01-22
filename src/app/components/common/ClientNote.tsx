import { ClientNoteProps } from "../../types/common";
import ImageOverlayCard from "./ImageOverlayCard";
import OverlayContent from "./OverlayContent";

const ClientNote = ({ wrapperClassName, imageOverlayCardData, overlayContentData }: ClientNoteProps) => {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-[60%_40%] ${wrapperClassName}`}>
            <ImageOverlayCard className="h-[568px]" title={imageOverlayCardData.title} description={imageOverlayCardData.description} imageUrl={imageOverlayCardData.imageUrl} ctaText="Read more" />
            <div className="bg-[#121212] justify-center flex flex-col p-8 gap-y-4">
                {
                    overlayContentData.map((row, idx) => (
                        <OverlayContent wrapperClassName={`!p-0 !h-fit ${idx < overlayContentData.length-1 && `!pb-9 border-b-[1px] border-b-[#DDDDDD]`}`} title={row.title} description={row.subTitle} ctaText="Read more" descriptionClassName="!text-[16px] !leading-[16px] mb-2" />
                    ))
                }
            </div>
        </div>
    )
}

export default ClientNote;