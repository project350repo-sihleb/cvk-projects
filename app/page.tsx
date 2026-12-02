import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowUpRight,
  Clock3,
  Hammer,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { allImages } from "./image-data";
import { LeadPrompts } from "./lead-prompts";
import { Reveal } from "./reveal";
import { ServiceCard } from "./service-card";
import { WhatsAppForm } from "./whatsapp-form";
import { WhatsAppButton } from "./whatsapp-button";

const services = [
  {
    name: "Bathrooms Renovation",
    icon: "bath",
    description: "A better kind of everyday.",
    detail:
      "Plan the bathroom around the way you live, with renovation, tiling and plumbing brought together in one project.",
    size: "large",
  },
  {
    name: "Home Maintenance",
    icon: "wrench",
    description: "The little things. Done right.",
    detail:
      "Get a practical point of contact for repairs and ongoing upkeep around your home.",
    size: "large",
  },
  {
    name: "Plumbing Services",
    icon: "droplets",
    description: "Expert help, around the clock.",
    detail:
      "Contact Eric for plumbing issues, installations and 24-hour home maintenance support.",
    size: "medium",
  },
  {
    name: "Ceiling Installation",
    icon: "ceiling",
    description: "A flawless finish, overhead.",
    detail:
      "Refresh a room with carefully installed ceilings and a clean, finished look.",
    size: "medium",
  },
  {
    name: "Tiling Wall & Floor",
    icon: "tiles",
    description: "Lines that feel just right.",
    detail:
      "Wall and floor tiling, aligned for a neat finish that suits the rest of your space.",
    size: "medium",
  },
  {
    name: "Plastering & Skimming",
    icon: "paintbrush",
    description: "Beautifully smooth, ready for anything.",
    detail:
      "Prepare uneven surfaces with plastering and skimming before the next stage of your renovation.",
    size: "medium",
  },
  {
    name: "Brickwork & Corners",
    icon: "brick",
    description: "The solid work behind every space.",
    detail:
      "Discuss brickwork repairs and careful corner details for your renovation.",
    size: "small",
  },
  {
    name: "Vinyl & Laminating Flooring",
    icon: "layers",
    description: "Good foundations. Lasting impact.",
    detail:
      "Explore vinyl and laminate flooring options for a refreshed, practical finish.",
    size: "small",
  },
] satisfies {
  name: string;
  icon: string;
  description: string;
  detail: string;
  size: "large" | "medium" | "small";
}[];

const trustFeatures: {
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string;
}[] = [
  {
    title: "24-Hour Availability",
    description:
      "Plumbing and home maintenance services are available around the clock.",
    icon: Clock3,
    detail: "HERE WHEN YOU NEED HELP",
  },
  {
    title: "Listed Service Areas",
    description:
      "Serving Cape Town, Stellenbosch, Durbanville, Tokai, Constantia, Delft, Bellville, Mozambique and Maputo.",
    icon: MapPin,
    detail: "CAPE TOWN · STELLENBOSCH · MAPUTO",
  },
  {
    title: "Expert Craftsmanship",
    description:
      "From bathroom renovations and tiling to brickwork and finishing, across eight home services.",
    icon: Hammer,
    detail: "08 HOME SERVICES",
  },
];

function BrandMark() {
  return (
    <a
      href="#home"
      aria-label="CVK Projects home"
      className="flex min-h-11 items-center gap-3"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 42 42"
        className="size-10 shrink-0"
        fill="none"
      >
        <path
          d="M5 18.5 21 5l16 13.5v17H5v-17Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M14 35.5V23h14v12.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="m16 15 8.5 8.5m-8.5 0 8.5-8.5m-7.25-1.25 1.25-1.25 8.5 8.5-1.25 1.25L17.25 14.25Z"
          stroke="#FACC15"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-semibold tracking-[0.16em] text-white">
        CVK <span className="text-white/50">PROJECTS</span>
      </span>
    </a>
  );
}

function getProjectPhotos(files: readonly string[]) {
  const imageFiles = [...files];

  for (let index = imageFiles.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [imageFiles[index], imageFiles[randomIndex]] = [
      imageFiles[randomIndex],
      imageFiles[index],
    ];
  }

  return imageFiles.slice(0, 21).map((filename, index) => ({
    src: `/images/${encodeURIComponent(filename)}`,
    alt: `CVK Projects renovation and maintenance project ${index + 1}`,
    label: `Project ${String(index + 1).padStart(2, "0")}`,
  }));
}

function HomeFallback() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#030712]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <BrandMark />
          <a
            href="tel:0834361573"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#facc15] px-5 text-sm font-bold text-[#101419]"
          >
            <Phone aria-hidden="true" size={16} />
            Call Now
          </a>
        </div>
      </header>
      <main
        aria-busy="true"
        className="min-h-[calc(100vh-4.5rem)] bg-[#030712] px-5 py-10 sm:px-8 lg:px-12"
      >
        <p role="status" className="sr-only">
          Loading CVK Projects.
        </p>
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="mb-6 h-10 w-48 rounded-full bg-white/[0.06]" />
          <div className="grid gap-4 md:min-h-[590px] md:grid-cols-4 md:grid-rows-2">
            <div className="min-h-[460px] rounded-3xl bg-white/[0.06] md:col-span-2 md:row-span-2" />
            <div className="min-h-[250px] rounded-3xl bg-white/[0.06] md:col-span-2" />
            <div className="hidden min-h-[250px] rounded-3xl bg-white/[0.06] md:block" />
            <div className="hidden min-h-[250px] rounded-3xl bg-white/[0.06] md:block" />
          </div>
        </div>
      </main>
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomePageContent />
    </Suspense>
  );
}

async function HomePageContent() {
  await connection();
  const projectPhotos = getProjectPhotos(allImages);
  const heroPhotoLayouts = [
    "md:col-start-3 md:col-span-2 md:row-start-1",
    "hidden md:block md:col-start-3 md:row-start-2",
    "hidden md:block md:col-start-4 md:row-start-2",
  ];
  const heroPhotos = projectPhotos.slice(0, 3).map((photo, index) => ({
    ...photo,
    layout: heroPhotoLayouts[index] ?? "",
  }));
  const gallery = projectPhotos.slice(3);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#030712]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <BrandMark />
          <a
            href="tel:0834361573"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#facc15] px-5 text-sm font-bold text-[#101419] shadow-[0_0_24px_rgba(250,204,21,0.2)] transition hover:bg-[#fde047] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15]"
          >
            <Phone aria-hidden="true" size={16} />
            Call Now
          </a>
        </div>
      </header>

      <main>
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="relative scroll-mt-20 overflow-hidden px-5 pt-7 pb-16 sm:px-8 sm:pt-10 sm:pb-20 lg:px-12 lg:pt-12"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs font-medium tracking-wide text-white/75 sm:text-sm">
                <span className="size-1.5 rounded-full bg-[#facc15] shadow-[0_0_10px_#facc15]" />
                Cape Town &amp; surrounds
              </span>
              <span className="hidden items-center gap-2 text-xs text-slate-400 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-[#25D366]" />
                Available 24 hours
              </span>
            </div>

            <Reveal className="mb-4 pl-1 text-xs font-semibold tracking-[0.19em] text-[#facc15] uppercase sm:text-sm">
              Transforming spaces with excellence and precision
            </Reveal>

            <div className="grid gap-4 md:min-h-[590px] md:grid-cols-4 md:grid-rows-2">
              <Reveal className="relative z-10 flex min-h-[460px] flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.09] via-white/[0.035] to-transparent p-6 backdrop-blur-lg sm:min-h-[490px] sm:p-9 md:col-span-2 md:row-span-2 md:p-10 lg:p-12">
                <div className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-[#facc15]/[0.075] blur-[90px]" />
                <h1
                  id="hero-heading"
                  className="relative text-[clamp(3.1rem,9vw,6.6rem)] leading-[0.88] font-black tracking-[-0.075em] text-white"
                >
                  Transform
                  <br />
                  Your Space.
                  <span className="mt-3 block bg-gradient-to-r from-[#facc15] via-[#f5b923] to-[#d89411] bg-clip-text text-transparent">
                    Premium
                    <br />
                    Renovation.
                  </span>
                </h1>

                <p className="relative mt-6 max-w-md text-sm leading-6 text-slate-300 sm:mt-7 sm:text-base sm:leading-7">
                  Expert craftsmanship for your home. From luxury bathroom
                  renovations to 24-hour plumbing services in Cape Town and
                  beyond.
                </p>

                <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href="#contact"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#facc15] px-6 text-sm font-bold text-[#111827] shadow-[0_0_32px_rgba(250,204,21,0.18)] transition hover:-translate-y-0.5 hover:bg-[#fde047] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#facc15] sm:px-7 sm:text-base"
                  >
                    Request a Free Quote
                    <ArrowUpRight aria-hidden="true" size={19} />
                  </a>
                  <a
                    href="tel:0834361573"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.045] px-5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#facc15]/40 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <Phone
                      aria-hidden="true"
                      size={17}
                      className="text-[#facc15]"
                    />
                    Call Eric: 083 436 1573
                  </a>
                </div>

                <div className="relative mt-8 flex items-center gap-2 text-xs text-slate-400">
                  <Clock3
                    aria-hidden="true"
                    size={14}
                    className="text-[#facc15]"
                  />
                  Home care, when you need it.
                </div>
              </Reveal>

              {heroPhotos.map((photo, index) => (
                <Reveal
                  key={photo.src}
                  className={`h-full ${photo.layout}`}
                >
                  <figure className="group relative aspect-[1.25] h-full min-h-[235px] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 md:aspect-auto md:min-h-0">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      fetchPriority={index === 0 ? "high" : undefined}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-[#030712]/5 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {photo.label}
                      </span>
                      <span className="hidden shrink-0 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[10px] tracking-wide text-white/65 backdrop-blur md:inline-flex">
                        0{index + 1} / 03
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="why-us"
          aria-labelledby="why-us-heading"
          className="scroll-mt-20 border-t border-white/[0.06] bg-[#050a15] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-12 text-center sm:mb-16">
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#facc15] uppercase">
                Good work. No guesswork.
              </p>
              <h2
                id="why-us-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
              >
                Why Choose{" "}
                <span className="text-[#facc15]">CVK Projects?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
                Quality craftsmanship, clear service details and a direct way to
                reach Eric.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
              {trustFeatures.map(
                ({ title, description, icon: Icon, detail }, index) => (
                  <Reveal key={title} delay={index * 0.06} className="h-full">
                    <article className="group h-full min-h-64 rounded-3xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:border-[#facc15]/45 hover:bg-white/[0.065] sm:p-8">
                      <span className="mb-6 flex size-12 items-center justify-center rounded-2xl border border-[#facc15]/15 bg-[#facc15]/[0.09] text-[#facc15] transition group-hover:border-[#facc15]/35 group-hover:bg-[#facc15]/[0.14]">
                        <Icon aria-hidden="true" size={23} strokeWidth={1.7} />
                      </span>
                      <h3 className="text-xl font-bold text-white">{title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-400">
                        {description}
                      </p>
                      <p className="mt-7 border-t border-white/[0.08] pt-4 text-[10px] font-semibold tracking-[0.15em] text-[#facc15]/75 uppercase">
                        {detail}
                      </p>
                    </article>
                  </Reveal>
                ),
              )}
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-20 border-t border-white/[0.06] bg-[#030712] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#facc15] uppercase">
                  What we do
                </p>
                <h2
                  id="services-heading"
                  className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-4xl font-black tracking-tighter text-transparent sm:text-6xl md:text-7xl"
                >
                  Complete care.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#a0aec0] sm:text-base">
                From the first tile to the final finish, dependable
                craftsmanship for every corner of your home.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-3 [grid-auto-rows:minmax(8.5rem,auto)] sm:grid-cols-2 sm:gap-4 sm:[grid-auto-rows:minmax(9rem,auto)] lg:grid-cols-4 lg:[grid-auto-rows:minmax(9rem,auto)]">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.name}
                  {...service}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="gallery"
          aria-labelledby="gallery-heading"
          className="scroll-mt-20 border-t border-white/[0.06] bg-[#070d18] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#facc15] uppercase">
                  Selected work
                </p>
                <h2
                  id="gallery-heading"
                  className="bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-4xl font-black tracking-tighter text-transparent sm:text-6xl md:text-7xl"
                >
                  Exceptional results.
                </h2>
              </div>
              <p className="text-sm text-[#a0aec0]">
                A closer look at the details that make a difference.
              </p>
            </Reveal>

            <div className="columns-1 gap-4 sm:columns-2 md:columns-3">
              {gallery.map((photo, index) => {
                const aspectRatios = [
                  "aspect-[0.82]",
                  "aspect-[1.16]",
                  "aspect-[0.94]",
                  "aspect-[1.3]",
                ];

                return (
                  <Reveal
                    key={photo.src}
                    delay={(index % 6) * 0.04}
                    className="mb-4 break-inside-avoid"
                  >
                    <figure
                      className={`group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${aspectRatios[index % aspectRatios.length]}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/85 via-transparent to-transparent opacity-90" />
                      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                        <span className="text-sm font-medium text-white sm:text-base">
                          {photo.label}
                        </span>
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition group-hover:border-[#facc15] group-hover:text-[#facc15]">
                          <ArrowUpRight aria-hidden="true" size={17} />
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 border-t border-white/[0.06] bg-[#030712] px-5 pt-20 pb-10 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#facc15] uppercase">
                  Let’s make it happen
                </p>
                <h2
                  id="contact-heading"
                  className="max-w-xl bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-4xl leading-[0.98] font-black tracking-tighter text-transparent sm:text-6xl"
                >
                  Let’s make it{" "}
                  <span className="bg-gradient-to-r from-[#facc15] to-[#d89411] bg-clip-text text-transparent">
                    happen.
                  </span>
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-6 text-[#a0aec0] sm:text-base sm:leading-7">
                  Call Eric for a free quote, or send a few details and we’ll
                  help you plan the next step.
                </p>
              </Reveal>

              <Reveal delay={0.08} className="mt-9 space-y-3">
                <a
                  href="tel:0834361573"
                  className="flex min-h-[5.5rem] items-center gap-4 rounded-2xl border border-[#facc15]/20 bg-gradient-to-r from-[#facc15]/[0.09] to-transparent px-4 py-4 transition hover:border-[#facc15]/50 hover:from-[#facc15]/[0.14] sm:px-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#facc15]/10 text-[#facc15]">
                    <Phone aria-hidden="true" size={20} />
                  </span>
                  <span>
                    <span className="block text-xs text-white/50">
                      Call Eric
                    </span>
                    <span className="mt-0.5 block text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
                      083 436 1573
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    className="ml-auto text-white/40"
                  />
                </a>

                <a
                  href="tel:0761668856"
                  className="flex min-h-[5.5rem] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4 transition hover:border-white/25 hover:bg-white/[0.06] sm:px-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#facc15]/10 text-[#facc15]">
                    <Phone aria-hidden="true" size={20} />
                  </span>
                  <span>
                    <span className="block text-xs text-white/50">
                      Alternate number
                    </span>
                    <span className="mt-0.5 block text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
                      076 166 8856
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    className="ml-auto text-white/40"
                  />
                </a>

                <a
                  href="https://wa.me/27834361573?text=Hi%20Eric%2C%20I%27d%20like%20a%20quote%20for%20a%20renovation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#25D366]/25 bg-[#25D366]/[0.09] px-5 text-sm font-semibold text-[#72e69d] transition hover:border-[#25D366]/50 hover:bg-[#25D366]/[0.14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
                >
                  Chat with Eric on WhatsApp
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>

                <a
                  href="mailto:cvkprojectsmaintenance@gmail.com"
                  className="flex min-h-14 items-center gap-4 px-2 text-sm text-[#c2c9d4] transition hover:text-[#facc15]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#facc15]">
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </span>
                  <span className="break-all">
                    cvkprojectsmaintenance@gmail.com
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#facc15]">
                    <MapPin aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Areas we cover
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#a0aec0]">
                      Cape Town, Stellenbosch, Durbanville, Tokai, Constantia,
                      Delft, Bellville, Mozambique, Maputo.
                    </p>
                    <p className="mt-4 flex items-center gap-2 text-xs font-medium text-white/70">
                      <Clock3
                        aria-hidden="true"
                        size={15}
                        className="text-[#facc15]"
                      />
                      Available 24 Hours
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <WhatsAppForm />
            </Reveal>
          </div>

          <footer className="mx-auto mt-16 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 pb-20 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
            <BrandMark />
            <p>Quality Work. Lasting Impact.</p>
            <p>© 2026 CVK Projects. All rights reserved.</p>
          </footer>
        </section>
      </main>

      <a
        href="tel:0834361573"
        className="fixed inset-x-0 bottom-0 z-40 flex min-h-[calc(4.5rem+env(safe-area-inset-bottom))] items-center justify-center gap-3 bg-[#facc15] px-5 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-base font-bold text-[#111827] shadow-[0_-8px_32px_rgba(250,204,21,0.2)] md:hidden"
      >
        <Phone aria-hidden="true" size={19} />
        Call Now · 083 436 1573
      </a>
      <WhatsAppButton />
      <LeadPrompts />
    </>
  );
}
