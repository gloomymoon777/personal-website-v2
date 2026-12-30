
'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';

const links = [['/', 'home'], ['/log', 'log'], ['/notes-app', 'notes app'], ['/other', 'other']];

export default function Nav() {

    const path = usePathname();
    return (
        <nav className = "nav-main">
            {links.map(([href, name]) => (
                <Link key={href} href={href} className={path === href ? 'active' : ''}>{name}</Link>
            ))}
        </nav>
    );

}