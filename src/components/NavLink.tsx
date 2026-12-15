'use client';

import { type Route } from 'next';
import { type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

type NavLinkProps = {
    href: Route;
    children: ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
    const pathname = usePathname();
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    return (
        <Button asChild variant={isActive ? 'primary' : 'ghost'} size="sm">
            <Link href={href} aria-current={isActive ? 'page' : undefined}>
                {children}
            </Link>
        </Button>
    );
}
