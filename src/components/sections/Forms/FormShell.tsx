"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Consent from "@/components/ui/form/Consent";
import FormDone from "@/components/ui/form/FormDone";
import MomentoButton from "@/components/ui/MomentoButton";
import { scrollToElement } from "@/components/ui/scrollToId";
import type { SendState } from "@/components/ui/form/useFormSend";

// What every form shares: the fields (children), the consent box, the send button, the error line,
// and the thank-you that replaces the form once sent. `ns`: the form's translations
// (submit, sending, error, missing, doneTitle, done, again, consent).
//
// The visitor is always shown what happened:
// - something missing: the page glides to the first field marked [data-invalid], puts the cursor in it,
//   and a line next to the button says some fields still need attention;
// - sent: the page glides to the thank-you (the form is much shorter than the thank-you's place, so
//   without this the visitor would be left looking at the footer).

type Props = {
    ns: string;
    state: SendState;
    onSubmit: (form: HTMLFormElement) => void;
    onAgain: () => void;
    /** the errors by field name, as the form found them (errors.consent goes under the checkbox) */
    errors: Record<string, string>;
    children: ReactNode;
};

export default function FormShell({ ns, state, onSubmit, onAgain, errors, children }: Props) {
    const t = useTranslations(ns);
    const formRef = useRef<HTMLFormElement>(null);
    const doneRef = useRef<HTMLDivElement>(null);
    const [attempt, setAttempt] = useState(0); // counts send clicks, so each one can show the first missing field
    const hasErrors = Object.keys(errors).length > 0;

    // after a send click that found errors: go to the first one
    useEffect(() => {
        const first = attempt ? formRef.current?.querySelector<HTMLElement>("[data-invalid]") : null;
        if (!first) return;
        scrollToElement(first, window.innerHeight * 0.3);
        first.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
    }, [attempt]);

    // once sent: the page got shorter, so re-measure the scroll effects (footer edge…), then show the thank-you
    useEffect(() => {
        if (state !== "done" || !doneRef.current) return;
        ScrollTrigger.refresh();
        scrollToElement(doneRef.current, window.innerHeight * 0.3);
    }, [state]);

    if (state === "done") {
        return (
            <div ref={doneRef}>
                <FormDone
                    title={t("doneTitle")}
                    text={t("done")}
                    action={
                        <button type="button" onClick={onAgain} className="font-body text-[14px] font-medium text-burgundy underline underline-offset-4 hover:text-burgundy-dark">
                            {t("again")}
                        </button>
                    }
                />
            </div>
        );
    }

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(e.currentTarget);
        setAttempt((n) => n + 1);
    };

    return (
        <form ref={formRef} noValidate onSubmit={submit} className="space-y-9">
            {children}
            <Consent ns={ns} error={errors.consent} />
            <div className="flex flex-wrap items-center gap-6">
                {/* hidden real submit button: Enter in a field still sends the form */}
                <button type="submit" tabIndex={-1} aria-hidden className="sr-only" />
                <MomentoButton onClick={() => state !== "sending" && formRef.current?.requestSubmit()} className="w-fit">
                    {state === "sending" ? t("sending") : t("submit")}
                </MomentoButton>
                {(state === "error" || hasErrors) && (
                    <p role="alert" className="max-w-[40ch] font-body text-[14px] leading-snug text-burgundy">
                        {hasErrors ? t("missing") : t("error")}
                    </p>
                )}
            </div>
        </form>
    );
}
