'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navlink = ({ url, name }: { url: string, name: string }) => {
    const path = usePathname();

    return (
        <Link className={`
            block
            mx-3
            px-2 py-1
            text-neutral-300
            hover:text-white
            ${path == `/${url}`? 'text-white font-bold tracking-normal' : ''}
            transition-colors duration-100
        `} href={`/${url}`}>{name}</Link>
    );
};

export default Navlink