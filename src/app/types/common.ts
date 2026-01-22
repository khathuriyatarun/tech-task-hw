export interface ClientCardProps {
    title: string;
    subTitle: string;
    image: string
}

export interface ClientNoteProps {
    wrapperClassName?: string;
    imageOverlayCardData: ImageOverlayCardProps;
    overlayContentData: {
        title: string;
        subTitle: string
    }[];
}


export interface ImageOverlayCardProps {
    imageUrl: string;
    title: string;
    description: string;
    ctaText?: string;
    className?: string;
}


export interface OverlayContentProps { 
    title: string,
    description: string,
    ctaText?: string,
    titleClassName?: string;
    descriptionClassName?: string;
    wrapperClassName?: string;
}