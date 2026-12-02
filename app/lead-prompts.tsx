"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function ScrollQuotePrompt() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsContactVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 480);
  });

  return (
    <AnimatePresence>
      {isVisible && !isContactVisible && (
        <motion.a
          href="#contact"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={
            shouldReduceMotion
              ? undefined
              : { opacity: 0, x: -18, transition: { duration: 0.16 } }
          }
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-4 z-40 flex min-h-12 items-center gap-3 rounded-full border border-white/15 bg-[#111827]/90 px-4 shadow-xl backdrop-blur-xl transition-colors hover:border-[#facc15]/50 hover:bg-[#111827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15] md:bottom-8 md:left-8"
          aria-label="Request a free project quote"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-[#facc15] text-[#111827]">
            <ArrowUpRight aria-hidden="true" size={17} />
          </span>
          <span className="pr-1 text-left">
            <span className="block text-[10px] font-medium tracking-wide text-slate-400 uppercase">
              Have a project?
            </span>
            <span className="block text-xs font-bold text-white">
              Request a free quote
            </span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function ExitConsultationPrompt() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hasOpened = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let activationTimer: number | undefined;

    function handleMouseLeave(event: MouseEvent) {
      if (
        event.clientY > 0 ||
        event.relatedTarget !== null ||
        hasOpened.current ||
        sessionStorage.getItem("cvk-consultation-prompt-shown") === "true"
      ) {
        return;
      }

      const contactSection = document.getElementById("contact");
      if (
        contactSection &&
        contactSection.getBoundingClientRect().top < window.innerHeight
      ) {
        return;
      }

      hasOpened.current = true;
      sessionStorage.setItem("cvk-consultation-prompt-shown", "true");
      setIsOpen(true);
    }

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      activationTimer = window.setTimeout(() => {
        document.addEventListener("mouseout", handleMouseLeave);
      }, 8000);
    }

    return () => {
      if (activationTimer !== undefined) {
        window.clearTimeout(activationTimer);
      }
      document.removeEventListener("mouseout", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function closePrompt() {
    setIsOpen(false);
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="lead-exit-dialog"
      aria-labelledby="exit-prompt-title"
      onCancel={(event) => {
        event.preventDefault();
        closePrompt();
      }}
      onClose={() => setIsOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) closePrompt();
      }}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1220] p-6 shadow-2xl sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-20 size-64 rounded-full bg-[#facc15]/[0.09] blur-[70px]"
        />
        <button
          type="button"
          onClick={closePrompt}
          autoFocus
          className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          aria-label="Close consultation offer"
        >
          <X aria-hidden="true" size={18} />
        </button>
        <span className="relative flex size-12 items-center justify-center rounded-2xl bg-[#facc15]/10 text-[#facc15]">
          <MessageCircle aria-hidden="true" size={22} />
        </span>
        <p className="relative mt-6 text-xs font-semibold tracking-[0.18em] text-[#facc15] uppercase">
          A quick word with Eric
        </p>
        <h2
          id="exit-prompt-title"
          className="relative mt-2 max-w-sm text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl"
        >
          Planning a renovation?
        </h2>
        <p className="relative mt-3 max-w-md text-sm leading-6 text-slate-300">
          Get a free consultation about your project. Call Eric directly or
          send a few details using the contact form.
        </p>
        <div className="relative mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:0834361573"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#facc15] px-5 text-sm font-bold text-[#111827] transition hover:scale-[1.02] hover:bg-[#fde047] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15]"
          >
            <Phone aria-hidden="true" size={16} />
            Call Eric
          </a>
          <a
            href="#contact"
            onClick={closePrompt}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:border-[#facc15]/35 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Request a free quote
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </motion.div>
    </dialog>
  );
}

export function LeadPrompts() {
  return (
    <>
      <ScrollQuotePrompt />
      <ExitConsultationPrompt />
    </>
  );
}
