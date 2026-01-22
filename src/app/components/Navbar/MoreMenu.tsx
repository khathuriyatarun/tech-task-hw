"use client";

import { useState } from "react";
import Image from "next/image";

const MENU_ITEMS = [
    "Home",
    "Work",
    "Culture",
    "Services",
    "Partners",
    "Stories",
    "Careers",
    "Events",
    "Contact",
];

export default function MoreMenu() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Trigger (three dots) */}
            <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="flex h-8 w-8 items-center justify-center rounded-full transition cursor-pointer"
            >
                <p className="text-[#0E0E0E]">MENU</p>
                <Image
                    src="/icons/three_dots.svg"
                    alt="three_dots"
                    width={30}
                    height={8}
                />
            </button>

            {/* Overlay */}
            {open && (
                <div className="fixed inset-0 z-50 bg-black text-white">
                    {/* Close */}
                    <div className="mx-auto flex items-center justify-between px-[50px] py-10">
                        <Image
                            src="/logo.svg"
                            alt="Hero illustration"
                            width={88}
                            height={25}
                        />

                        <button
                            aria-label="Close menu"
                            onClick={() => setOpen(false)}
                            className="text-2xl cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Menu content */}
                    <div className="flex h-full w-full items-start max-w-7xl mx-auto justify-end px-6">
                        <ul className="space-y-4 w-full text-right text-[34px] md:text-[60px] font-light tracking-wide">
                            {MENU_ITEMS.map((item) => (
                                <li
                                    key={item}
                                    className="cursor-pointer opacity-80 hover:opacity-100 transition border-b-[1px] border-[#DDDDDD]"
                                >
                                    {item.toUpperCase()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}
