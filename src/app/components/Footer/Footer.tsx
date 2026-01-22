"use client";

import Image from "next/image";
const NAV_ITEMS = ["work", "culture", "services", "insights", "careers", "contact"];

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      };


    return (
        <div className="flex">
            <div className="py-[60px] bg-[#121212] w-full pl-[50px] pr-[38px]">
                <div className="flex pb-[60px] border-b-[1px] border-b-[#3E3E3E]">
                    <Image
                        className="hidden md:inline-flex"
                        src="/logo.svg"
                        alt="Hero illustration"
                        width={88}
                        height={25}
                    />
                    <ul className="md:pl-[110px] flex flex-col md:flex-row items-center gap-y-12 md:gap-x-5 text-white text-[16px]">
                        {NAV_ITEMS.map((item) => (
                            <li
                                key={item}
                                className="cursor-pointer border-b-1 border-[#121212] hover:border-white transition-colors uppercase"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col md:flex-row gap-y-6 text-[#808080] justify-between pt-[60px]">
                    <div className="flex flex-col md:flex-row gap-x-9">
                        <p>Chamber of Commerce: 63464101  </p>
                        <p>VAT: NL 8552.47.502.B01  </p>
                        <p>Terms and conditions  </p>
                    </div>
                    <p>2025 Dept Agency</p>

                </div>
            </div>
            <div className="w-[117px] flex shrink-0 items-center justify-center hidden lg:inline-flex">
                <button onClick={scrollToTop} className="flex items-center flex-col gap-y-4 text-[#5115F7] text-[18px] cursor-pointer">
                    <Image
                        src="/arrow_up.svg"
                        alt="Hero illustration"
                        width={18}
                        height={36}
                    />
                    Top
                </button>
            </div>
        </div>
    )
}

export default Footer;