import { ClientCardProps } from "../../types/common";
import ImageOverlayCard from "./ImageOverlayCard";

const ClientCard = ({ data }: { data: ClientCardProps[]}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2">
            {
                data.map((row: any) => (
                    <ImageOverlayCard title={row.title} description={row.subTitle} imageUrl={row.image} ctaText="Read more" />
                ))
            }
        </div>
    )
}

export default ClientCard;