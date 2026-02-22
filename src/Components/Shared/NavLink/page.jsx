
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

export default function NavLink({ href, children }) {
    const pathName = usePathname();
    const isActive =
        href === "/"
            ? pathName === "/"
            : pathName.startsWith(href);

    // console.log(pathName);
    return (<Link className={`${isActive && " bg-gray-500"}`} href={href}>{children}</Link>
    )
}
