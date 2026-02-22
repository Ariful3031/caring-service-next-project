
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

export default function NavLink({ href, children }) {
    const pathName = usePathname();
    const isActive =
        href === "/"
            ? pathName === "/"
            :pathName. startsWith(href);

    // console.log(pathName);
    return (<Link className={`${isActive && "bg-pink-500 text-white px-1 rounded-md"}`} href={href}>{children}</Link>
    )
}
