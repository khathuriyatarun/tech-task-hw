import React from 'react';
import Image from "next/image";
import MoreMenu from './MoreMenu';

const NAV_ITEMS = ["work", "culture", "services", "insights", "careers", "contact"];

const Navbar = () => {
    return (
        <nav className="w-full md:bg-[#121212] py-3 md:py-10">
            <div className="mx-auto flex px-[50px] items-center justify-between">

                <div className="text-xl font-semibold tracking-tight">
                    <Image
                        className='hidden md:inline'
                        src="/logo.svg"
                        alt="Hero illustration"
                        width={88}
                        height={25}
                    />
                    <Image
                        className='md:hidden'
                        src="/logo_black.svg"
                        alt="Hero illustration"
                        width={88}
                        height={25}
                    />
                </div>

                <div className='flex gap-[96px]'>
                    <div className="hidden lg:flex items-center gap-6">
                        <ul className="flex items-center gap-x-12 text-white text-[18px]">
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
                    <MoreMenu />

                </div>
            </div>
        </nav>
    );
}

export default Navbar;