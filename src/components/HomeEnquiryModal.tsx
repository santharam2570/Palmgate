"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ShieldCheck, Sparkles, X } from "lucide-react";
import mark from "@/assets/brand/palmgate-mark.png";
import wordmark from "@/assets/brand/palmgate-wordmark.png";
import { enquiryTypes } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";

const landingEnquiryTypes = enquiryTypes.filter((type) => type.audience === "individual").map((type) => type.id);

const SCROLLS_TO_OPEN = 2;
const MIN_SCROLL_PX = 48;
const GESTURE_IDLE_MS = 220;
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const highlights = [
  { icon: Sparkles, title: "Course guidance", body: "Find the right training path for your goals." },
  { icon: ShieldCheck, title: "Study abroad support", body: "Get help with destinations, intakes and next steps." },
];

export function HomeEnquiryModal() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || open) return;

    let lastScrollY = window.scrollY;
    let gestureStartY: number | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let scrolls = 0;

    function finishGesture() {
      clearTimeout(idleTimer);
      if (gestureStartY === null) return;
      const distance = window.scrollY - gestureStartY;
      gestureStartY = null;
      if (distance < MIN_SCROLL_PX) return;
      scrolls += 1;
      if (scrolls >= SCROLLS_TO_OPEN) setOpen(true);
    }

    function onScroll() {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      if (delta <= 0) return;
      if (gestureStartY === null) gestureStartY = y - delta;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(finishGesture, GESTURE_IDLE_MS);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", finishGesture);
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", finishGesture);
    };
  }, [dismissed, open]);

  useEffect(() => {
    if (!open) return;

    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === closeRef.current,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastFocusRef.current?.focus();
    };
  }, [open]);

  function close() {
    setOpen(false);
    setDismissed(true);
  }

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" onClick={close}>
      <div aria-hidden className="absolute inset-0 animate-modal-fade bg-ink-950/75 backdrop-blur-md" />
      <div aria-hidden className="absolute inset-0 animate-modal-fade bg-grid opacity-50" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[96dvh] w-full max-w-5xl animate-modal-in flex-col overflow-hidden rounded-t-[1.75rem] bg-ink-950 shadow-[0_30px_80px_-24px_rgb(0_0_0/0.7)] sm:max-h-[min(94dvh,50rem)] sm:rounded-[1.75rem] lg:grid lg:h-[min(92dvh,48rem)] lg:grid-cols-[minmax(17rem,0.82fr)_1.28fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <aside className="relative isolate shrink-0 overflow-hidden px-5 pt-5 pb-5 sm:px-7 sm:pt-7 lg:flex lg:flex-col lg:justify-between lg:px-8 lg:py-8">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-70" />
          <div aria-hidden className="glow absolute -top-24 -left-16 -z-10 size-72 text-palm-400/35" />
          <div aria-hidden className="glow absolute right-0 -bottom-24 -z-10 size-64 text-palm-700/40" />
          <div aria-hidden className="absolute inset-y-8 right-0 hidden w-px bg-gradient-to-b from-transparent via-palm-400/40 to-transparent lg:block" />

          <div>
            <div className="flex items-center gap-2.5">
              <Image src={mark} alt="" className="h-9 w-auto" />
              <span className="flex flex-col leading-none">
                <Image src={wordmark} alt={site.name} className="h-6 w-auto" />
                <span className="mt-1 text-[0.5rem] font-semibold tracking-[0.28em] text-palm-300/80 uppercase">International</span>
              </span>
            </div>

            <p className="mt-5 hidden text-[0.65rem] font-semibold tracking-[0.22em] text-palm-300 uppercase lg:block">Start a conversation</p>
            <h2 id={titleId} className="mt-2 max-w-[16rem] font-display text-[1.65rem] leading-[1.15] font-bold tracking-tight text-white sm:max-w-none sm:text-3xl">
              Open the <span className="text-gradient">gate</span> to your next step
            </h2>
            <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-ink-400 lg:block">
              Tell us whether you want course guidance or an education consultation, and our team will get back to you.
            </p>
          </div>

          <ul className="mt-6 hidden space-y-3 lg:block">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-palm-gradient text-white">
                  <item.icon className="size-4" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{item.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-400">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#f4f7ff] lg:h-full">
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-ink-100 bg-white/90 text-ink-500 shadow-sm backdrop-blur-sm transition hover:border-palm-400/40 hover:text-ink-950 sm:top-4 sm:right-4"
            aria-label="Close enquiry form"
          >
            <X className="size-5" />
          </button>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-16 pb-6 sm:px-7 sm:pt-[4.5rem] sm:pb-8">
            <EnquiryForm types={landingEnquiryTypes} variant="modal" />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
