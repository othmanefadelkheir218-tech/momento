"use client";

import { ReactNode } from "react";
import CostumButton from "@/components/CostumButton";
import TransitionLink from "@/components/TransitionLink";

// The Momento button: the header button's shape (16px radius, 1.5px border) and its hover fill
// (a colour rises from the bottom, magnetic text). Only the font (Manrope) and the colours change.
//
//   primary → burgundy button, cream text; on hover it fills with cream, text burgundy (on cream)
//   light   → cream button, burgundy text        (on burgundy backgrounds)
//   ghost   → outlined burgundy, see-through     (secondary actions on cream)
// `label` makes it a round icon button (e.g. a social media logo): the label is read by screen readers.

type Variant = "primary" | "light" | "ghost";

const VARIANTS: Record<Variant, { className: string; fill: string; hoverText: string }> = {
    primary: { className: "bg-burgundy text-cream border-burgundy", fill: "#F7EFE2", hoverText: "#751B32" },
    light: { className: "bg-cream text-burgundy border-cream", fill: "#5A1124", hoverText: "#F7EFE2" },
    ghost: { className: "bg-cream/60 text-burgundy border-burgundy", fill: "#751B32", hoverText: "#F7EFE2" },
};

type Props = {
    /** the page to open (ignored when `onClick` is given) */
    href?: string;
    /** an action instead of a page (e.g. scroll to a form, apply a filter) */
    onClick?: () => void;
    /** the text, or an icon when `label` is given */
    children: ReactNode;
    /** for an icon button: what it is (read by screen readers, shown on hover as a tooltip) */
    label?: string;
    variant?: Variant;
    /** Opens in a new tab (Instagram, TikTok…). Site pages use the page transition.
     *  Pages are real links (right click → "Open link in new tab" works). */
    external?: boolean;
    className?: string;
};

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-caramel";

export default function MomentoButton({ href = "/", onClick, children, label, variant = "primary", external = false, className = "" }: Props) {
    const style = VARIANTS[variant];

    const button = (asLink: boolean) => (
        <CostumButton
            // a link button: the <a> around it is what the keyboard and the browser see
            {...(asLink
                ? {}
                : {
                      role: "button",
                      tabIndex: 0,
                      onClick,
                      onKeyDown: (e: React.KeyboardEvent) => {
                          if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              onClick?.();
                          }
                      },
                  })}
            aria-label={asLink ? undefined : label}
            title={label}
            backgroundColor={style.fill}
            hoverTextColor={style.hoverText}
            className={`rounded-2xl! border-[1.5px]! ${label ? "p-3.5" : "px-7 py-4"} ${asLink ? "" : FOCUS} ${style.className} ${asLink ? "" : className}`}
        >
            <span className="block font-body font-semibold text-sm tracking-[.04em] leading-none whitespace-nowrap">
                {children}
            </span>
        </CostumButton>
    );

    // An action (submit a form, apply a filter…): a button.
    if (onClick) return button(false);

    // A page: a real link, so the browser offers "Open link in new tab" (right click, Cmd/Ctrl + click).
    const linkClass = `inline-block rounded-2xl ${FOCUS} ${className}`;
    return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={linkClass}>
            {button(true)}
        </a>
    ) : (
        <TransitionLink href={href} label={label} className={linkClass}>
            {button(true)}
        </TransitionLink>
    );
}
