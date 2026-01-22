import Image from "next/image";
import {OverlayContentProps} from '../../types/common'

const OverlayContent = ({ title, description, ctaText, titleClassName, descriptionClassName, wrapperClassName }: OverlayContentProps) => {
    return (
        <div className={`relative flex h-full items-end p-8 ${wrapperClassName}`}>
            <div className="text-white">
                <h3 className={`text-[16px] font-light mb-4 ${titleClassName}`}>{title}</h3>
                <p className={`text-[26px] leading-[26px] md:text-[48px] md:leading-12 ${descriptionClassName}`}>{description}</p>

                <button className="bg-transparent px-0 py-0 hidden md:flex items-center gap-x-3 cursor-pointer">
                    <Image
                        src="/elipsis.svg"
                        alt="Hero illustration"
                        width={12}
                        height={12}
                    />
                    {ctaText}
                </button>
            </div>
        </div>
    )
};

export default OverlayContent;