"use client";

import { forwardRef, MouseEvent, ReactNode } from "react";
import { useTransition } from "@/Context/TransitionContext";
import { Link, usePathname } from "@/i18n/navigation";

// A link to a page of the site. It is a real <a href> (with the language in the address), so the
// browser offers "Open link in new tab", Cmd/Ctrl + click and middle click work, and search engines
// follow it. A plain click plays the page transition (cover → new page) instead of a hard jump.
// `onClick` runs first; calling e.preventDefault() in it cancels the navigation (e.g. after a drag).

interface TransitionLinkProps {
    href: string;
    label?: string;
    className?: string;
    children?: ReactNode;
    onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    tabIndex?: number;
    "aria-label"?: string;
    title?: string;
    onDragStart?: (e: React.DragEvent<HTMLAnchorElement>) => void;
    style?: React.CSSProperties;
}

/** true when the browser should handle the click itself (new tab, new window, download…) */
const opensElsewhere = (e: MouseEvent) => e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(({ href, className = "", children, onClick, label, ...rest }, ref) => {
    const { animatePageOut } = useTransition();
    const pathname = usePathname();

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || opensElsewhere(e)) return;
        e.preventDefault();
        // Already on this page: do nothing
        if (pathname === href) return;
        animatePageOut(href);
    };

    return (
        <Link ref={ref} href={href} aria-label={label} className={`cursor-pointer ${className}`} onClick={handleClick} {...rest}>
            {children}
        </Link>
    );
});

TransitionLink.displayName = "TransitionLink";

export default TransitionLink;
