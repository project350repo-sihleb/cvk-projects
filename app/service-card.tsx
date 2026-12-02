"use client";

import {
  ArrowUpRight,
  Bath,
  BrickWall,
  ChevronDown,
  Droplets,
  Grid2X2,
  Layers,
  Paintbrush,
  PanelsTopLeft,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { PointerEvent } from "react";

const icons: Record<string, LucideIcon> = {
  bath: Bath,
  brick: BrickWall,
  ceiling: PanelsTopLeft,
  droplets: Droplets,
  layers: Layers,
  paintbrush: Paintbrush,
  tiles: Grid2X2,
  wrench: Wrench,
};

const layoutClasses = {
  large: "col-span-1 row-span-1 lg:col-span-2 lg:row-span-2",
  medium: "col-span-1 row-span-1 lg:col-span-1",
  small: "col-span-1 row-span-1 lg:col-span-2",
} as const;

type ServiceCardProps = {
  name: string;
  icon: string;
  description: string;
  detail: string;
  size: keyof typeof layoutClasses;
  index: number;
};

export function ServiceCard({
  name,
  icon,
  description,
  detail,
  size,
  index,
}: ServiceCardProps) {
  const Icon = icons[icon];

  if (!Icon) {
    throw new Error(`Unknown service icon: ${icon}`);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - bounds.top}px`,
    );
  }

  return (
    <article
      onPointerMove={handlePointerMove}
      className={`service-glow group relative isolate flex min-h-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.045] p-4 backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-[#facc15]/40 sm:p-5 lg:p-6 ${size === "small" ? "flex-row items-center gap-4" : "flex-col justify-between"} ${layoutClasses[size]}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(250,204,21,0.12), transparent 68%)",
        }}
      />
      {size === "large" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-5 -translate-y-[58%] text-[#facc15]/20 sm:right-8"
        >
          <div className="relative flex size-32 items-center justify-center rounded-full border border-[#facc15]/10 bg-[radial-gradient(circle,rgba(250,204,21,0.1),transparent_72%)] sm:size-44">
            <span className="absolute inset-3 rounded-full border border-white/[0.06]" />
            <span className="absolute inset-6 rounded-full border border-[#facc15]/[0.08]" />
            <Icon
              aria-hidden="true"
              size={76}
              strokeWidth={0.85}
              className="size-14 sm:size-[4.75rem]"
            />
          </div>
        </div>
      )}
      <div
        className={`flex items-start justify-between gap-2 ${size === "small" ? "shrink-0" : ""}`}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#facc15]/15 bg-[#facc15]/[0.08] text-[#facc15] transition duration-300 group-hover:border-[#facc15]/35 group-hover:bg-[#facc15]/[0.14] sm:size-12">
          <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
        </span>
        <span
          className={`pt-1 text-[10px] font-medium tracking-[0.16em] text-white/35 ${size === "small" ? "absolute top-3 right-4 sm:top-4 sm:right-5" : ""}`}
        >
          0{index + 1}
        </span>
      </div>
      <div className={size === "small" ? "min-w-0" : "mt-7"}>
        <h3 className="text-sm leading-5 font-semibold text-white sm:text-base lg:text-lg">
          {name}
        </h3>
        <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
          {description}
        </p>
        <details className="service-details group/details mt-1 border-t border-white/[0.08]">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-xs font-medium text-[#facc15] outline-none transition hover:text-[#fde047] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]">
            Learn more
            <ChevronDown
              aria-hidden="true"
              size={15}
              className="shrink-0 transition-transform group-open/details:rotate-180"
            />
          </summary>
          <p className="pb-2 text-xs leading-5 text-slate-300">{detail}</p>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#facc15] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
          >
            Discuss your project
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </details>
      </div>
    </article>
  );
}
