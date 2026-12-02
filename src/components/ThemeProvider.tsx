"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes adds a small <script> that sets the theme before the page shows. It only has to run from
// the server's HTML. In the browser React 19 warns about any script it renders ("Encountered a script
// tag…"), so there we mark it as plain data, which React accepts.
const SCRIPT_PROPS = { type: typeof window === "undefined" ? "text/javascript" : "application/json" };

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return (
        <NextThemesProvider scriptProps={SCRIPT_PROPS} {...props}>
            {children}
        </NextThemesProvider>
    );
}
