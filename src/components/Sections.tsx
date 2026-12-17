import type { ReactNode } from "react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import { FiCheck } from "react-icons/fi";
import { MdPinDrop, MdVerified } from "react-icons/md";
import { PiBuildings, PiHouseLine } from "react-icons/pi";
import {
  FaCheck,
  FaClock,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
  FaShield,
} from "react-icons/fa6";
import { site, type SectionId } from "@/config/site.config";
import { Button, Photo, Reveal } from "./ui";
import { ContactForm } from "./ContactForm";

const Wave = ({ className, base }: { className: string; base?: boolean }) => (
  <svg
    aria-hidden
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    className={`pointer-events-none absolute inset-x-0 block w-full ${className}`}
  >
    <path
      fill="currentColor"
      d="M0 0C300 0 520 30 820 80S1200 120 1440 120H0Z"
    />
    {base && <path fill="currentColor" d="M0 112H1440V120H0Z" />}
  </svg>
);
const Title = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-10 text-center">{children}</h2>
);
const card = "shadow-soft rounded-2xl bg-bg text-ink";
const icons = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  tiktok: FaTiktok,
};

function Hero() {
  const h = site.hero;
  return (
    <section className="relative isolate flex min-h-[calc(100svh-8rem)] flex-col text-white sm:min-h-[calc(100svh-3.5rem)]">
      <Photo {...h.image} priority className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-overlay/50" />
      <div className="wrap flex grow flex-col justify-end pb-16 pt-28 sm:pb-1 sm:pt-[clamp(7rem,17vh,10rem)]">
        <p className="mb-3 text-xs font-bold tracking-[.15em] sm:mb-4 sm:text-base sm:tracking-[.25em]">
          {h.eyebrow}
        </p>
        <h1 className="max-w-4xl text-[2.25rem] sm:text-[clamp(2.25rem,min(5.5vw,8vh),4.5rem)]">
          {h.title}
        </h1>
        <hr className="my-4 w-80 max-w-full border-white sm:my-[2.5vh]" />
        <Button
          href={site.cta.href}
          arrow
          className="self-start text-lg sm:text-xl lg:text-2xl"
        >
          {site.cta.quote}
        </Button>
        <ul className="mt-8 flex flex-wrap gap-2 sm:mt-[clamp(2rem,10vh,7rem)] sm:gap-3">
          {h.badges.map((b) => (
            <li
              key={b}
              className="shadow-soft rounded-full border border-white/40 bg-accent/70 px-4 py-2 text-sm font-bold sm:px-6 sm:py-3 sm:text-base"
            >
              <span aria-hidden>➤ </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative shrink-0 bg-bg sm:h-[clamp(6rem,17vh,10.5rem)] sm:bg-transparent">
        <Wave className="bottom-full -mb-0.5 h-8 text-bg sm:-bottom-0.5 sm:mb-0 sm:h-full" />
        <ul className="wrap flex items-center justify-center gap-6 py-3 text-ink sm:absolute sm:inset-x-0 sm:bottom-3 sm:justify-start sm:gap-7 sm:py-0">
          <li>
            <Photo {...site.logo} className="size-12 rounded-full sm:size-14" />
          </li>
          {site.social.map((s) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.icon}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-1 hover:text-accent"
                >
                  <Icon aria-hidden className="size-7 sm:size-8" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="flex min-h-14 items-center overflow-hidden bg-accent text-lg text-white md:text-2xl">
      <div className="ticker flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 flex-wrap"
          >
            {site.ticker.map((t) => (
              <li key={t} className="px-4">
                {t}{" "}
                <span aria-hidden className="pl-6">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const featureIcons = {
  verified: MdVerified,
  check: FaCheck,
  pin: MdPinDrop,
  shield: FaShield,
};

function Features() {
  return (
    <section className="py-20">
      <ul className="wrap grid gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-14">
        {site.features.map((f) => {
          const Icon = featureIcons[f.icon];
          return (
            <li
              key={f.title}
              className={`flex flex-col items-center rounded-3xl px-7 py-10 text-center shadow-[0_2px_18px] shadow-accent/40 bg-bg transition duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white`}
            >
              <Icon aria-hidden className="size-14 text-accent" />
              <h2 className="mb-5 mt-8 !text-2xl xl:!text-3xl">{f.title}</h2>
              <p className="text-lg leading-relaxed">{f.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const solutionIcons = { home: PiHouseLine, building: PiBuildings };

function Solutions() {
  const s = site.solutions;
  return (
    <section id="services" className="overflow-hidden pb-24 pt-10">
      <div className="wrap text-center">
        <h2>{s.title}</h2>
        <hr className="mx-auto my-6 w-80 max-w-full border-line" />
        <p className="mx-auto max-w-4xl text-lg leading-loose text-muted">
          {s.text}
        </p>
      </div>
      <div className="mt-16 grid gap-10 px-4 lg:grid-cols-2 lg:gap-24 lg:px-0">
        {s.cards.map((c, i) => {
          const Icon = solutionIcons[c.icon];
          return (
            <article
              key={c.title}
              className={`group shadow-soft flex flex-col rounded-[2.5rem] p-7 transition-transform duration-500 motion-reduce:transition-none md:p-12 ${i % 2 ? "lg:rounded-r-none lg:pr-[5vw] lg:hover:-translate-x-4" : "lg:rounded-l-none lg:pl-[5vw] lg:hover:translate-x-4"}`}
            >
              <div className="flex items-start justify-between">
                <Icon
                  aria-hidden
                  className="size-28 text-accent transition-transform duration-500 group-hover:-translate-y-3"
                />
                <span
                  aria-hidden
                  className={`grid size-20 place-items-center rounded-full text-5xl text-white transition-all duration-700 motion-reduce:transition-none md:size-24 bg-primary group-hover:bg-accent ${i % 2 ? "group-hover:-translate-x-4" : "group-hover:translate-x-4"}`}
                >
                  <svg
                    viewBox="0 0 48 48"
                    fill="currentColor"
                    className={`size-3/5 transition-transform duration-700 motion-reduce:transition-none group-hover:rotate-90`}
                  >
                    <path d="M42 8V42H8V36C17 36 24 33 28 30L7 9L12 4L33 25C35 21 36 15 36 8Z" />
                  </svg>
                </span>
              </div>
              <h3 className="mt-12 text-3xl">{c.title}</h3>
              <hr className="my-4 w-48 border-t-2 border-accent" />
              <p className="text-lg leading-relaxed text-muted">{c.text}</p>
              <ul className="mb-10 mt-8 grow space-y-6">
                {c.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-6 text-lg font-bold"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-2xl text-white">
                      <FiCheck aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Button
                href={site.cta.href}
                variant="accent"
                className="self-center text-lg"
              >
                <span aria-hidden>➤</span>
                {c.button}
              </Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Intro() {
  const s = site.intro;
  return (
    <section className="relative bg-linear-to-b from-bg from-55% to-accent/60 pb-40 pt-24">
      <div className="wrap grid items-center gap-20 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-xl">
          <span
            aria-hidden
            className="blob absolute inset-0 translate-x-6 translate-y-8 rotate-12 bg-primary/70"
          />
          <span
            aria-hidden
            className="blob absolute inset-0 translate-x-3 translate-y-3 -rotate-6 bg-accent"
          />
          <Photo {...s.image} className="blob shadow-soft aspect-square" />
        </Reveal>
        <div className="max-w-xl">
          <h2 className="!text-3xl">{s.title}</h2>
          <p className="my-5 leading-relaxed text-muted">{s.text}</p>
          <Button href="#services">{s.button}</Button>
        </div>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 1800 80"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-0.5 block h-14 w-full text-primary md:h-20"
      >
        <path
          fill="currentColor"
          d={`M0 60${"c50 0 70-35 110-35s60 35 190 35".repeat(6)}V80H0Z`}
        />
      </svg>
    </section>
  );
}

function Standard() {
  const s = site.standard,
    [a, b, c] = s.images;
  return (
    <section
      id="about"
      className="wrap grid items-center gap-14 py-24 lg:grid-cols-2"
    >
      <Reveal className="order-2 lg:order-1">
        <Photo {...a} className="shadow-soft aspect-square w-4/5 rounded-3xl" />
        <div className="relative -mt-32 flex items-start justify-end">
          <Photo
            {...b}
            className="shadow-soft aspect-[5/4] w-1/2 rounded-2xl"
          />
          <Photo
            {...c}
            className="shadow-soft -ml-8 mt-24 aspect-[5/4] w-[45%] rounded-2xl"
          />
        </div>
      </Reveal>
      <div className="order-1 lg:order-2">
        <h2>{s.title}</h2>
        <hr className="my-6 w-96 max-w-full border-primary" />
        {s.paragraphs.map((p) => (
          <p key={p} className="mb-6 text-lg leading-loose text-muted">
            {p}
          </p>
        ))}
        <Button href={site.cta.href} className="lg:ml-16">
          <span aria-hidden>➤</span>
          {site.cta.quote}
        </Button>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-primary py-24 text-white">
      <div className="wrap">
        <Title>{site.services.title}</Title>
        <ul className="flex flex-wrap justify-center gap-8">
          {site.services.items.map((s) => (
            <li
              key={s.title}
              className={`${card} flex w-full max-w-md flex-col overflow-hidden md:w-[calc(50%-1rem)] xl:w-[calc(33.333%-1.4rem)]`}
            >
              <Photo {...s.image} className="aspect-[4/3]" />
              <div className="flex grow flex-col items-start p-7">
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mb-6 mt-3 grow leading-relaxed text-muted">
                  {s.text}
                </p>
                <Button href={site.cta.href} variant="accent">
                  {site.cta.quote}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Results() {
  const r = site.results,
    lift = ["lg:mt-48", "lg:mt-24", "lg:mt-0"];
  return (
    <section
      id="gallery"
      className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_2fr]"
    >
      <div>
        <h2>{r.title}</h2>
        <p className="my-7 text-lg leading-loose">{r.text}</p>
        <Button href={site.cta.href} variant="accent" className="text-lg">
          {r.button}
        </Button>
      </div>
      <Reveal className="grid items-start gap-6 sm:grid-cols-3 lg:pb-12">
        {r.images.map((i, n) => (
          <Photo
            key={i.src}
            {...i}
            className={`shadow-soft aspect-[7/10] rounded-2xl ${lift[n % 3]}`}
          />
        ))}
      </Reveal>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-surface py-24">
      <div className="wrap">
        <Title>{site.process.title}</Title>
        <ol className="grid gap-6 md:grid-cols-4">
          {site.process.steps.map((s, i) => (
            <li key={s.title} className={`${card} p-7`}>
              <span
                aria-hidden
                className="mb-5 grid size-12 place-items-center rounded-full bg-accent text-xl text-white"
              >
                {i + 1}
              </span>
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="wrap py-24">
      <Title>{site.pricing.title}</Title>
      <ul className="grid gap-8 lg:grid-cols-3">
        {site.pricing.plans.map((p) => (
          <li
            key={p.name}
            className={`${card} flex flex-col items-center p-9 text-center`}
          >
            <h3 className="text-xl">{p.name}</h3>
            <p className="my-4 text-4xl font-bold">{p.price}</p>
            <p className="mb-7 grow text-muted">{p.text}</p>
            <Button href={site.cta.href}>{site.cta.quote}</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Testimonials() {
  const t = site.testimonials;
  if (!t.items.length) return null;
  return (
    <section className="wrap py-24">
      <Title>{t.title}</Title>
      <ul className="grid gap-8 md:grid-cols-3">
        {t.items.map((i) => (
          <li key={i.name} className={`${card} p-8`}>
            <blockquote>{i.quote}</blockquote>
            <p className="mt-4 font-bold">{i.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-surface py-24">
      <div className="wrap !max-w-4xl">
        <Title>{site.faq.title}</Title>
        {site.faq.items.map((f) => (
          <details key={f.q} className={`${card} mb-4 px-6 py-5`}>
            <summary className="cursor-pointer text-lg font-bold">
              {f.q}
            </summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  const c = site.finalCta;
  return (
    <section className="relative isolate flex min-h-[40rem] items-center text-center text-white lg:min-h-[58rem]">
      {/* dark layers stop 2px short of the edges so no hairline shows beside the waves */}
      <div className="absolute inset-x-0 inset-y-0.5 -z-10 [clip-path:inset(0)]">
        <Photo {...c.image} className="!fixed inset-0" />
        <div className="absolute inset-0 bg-overlay/75" />
      </div>
      <Wave
        base
        className="-top-0.5 h-16 rotate-180 -scale-x-100 text-bg md:h-32"
      />
      <div className="wrap !max-w-4xl py-32">
        <h2>{c.title}</h2>
        <p className="mx-auto my-6 max-w-3xl text-lg leading-relaxed">
          {c.text}
        </p>
        <Button
          href={site.cta.href}
          variant="accent"
          className="w-full max-w-md text-lg"
        >
          {c.button}
        </Button>
      </div>
      <Wave base className="-bottom-0.5 h-16 text-primary md:h-32" />
    </section>
  );
}

function ServiceMap() {
  const m = site.map;
  return (
    <section className="bg-primary py-24 text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2>{m.title}</h2>
          <span
            aria-hidden
            className="my-6 block h-1 w-24 rounded-full bg-accent"
          />
          <p className="max-w-xl text-lg leading-relaxed text-white/80">
            {m.text}
          </p>
          <ul className="mt-8 space-y-4">
            {site.areas.map((a) => (
              <li key={a} className="flex items-center gap-4 text-lg">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-accent"
                >
                  <FaLocationDot />
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>
        <iframe
          title={`Map of ${m.query}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(m.query)}&z=${m.zoom}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="shadow-soft block h-[30rem] w-full rounded-3xl border-0"
        />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap grid gap-12 py-24 lg:grid-cols-2">
      <div>
        <h2>{site.contact.title}</h2>
        <span
          aria-hidden
          className="my-6 block h-1 w-24 rounded-full bg-accent"
        />
        <p className="max-w-xl text-lg leading-relaxed text-muted">
          {site.contact.intro}
        </p>
        <address className="mt-8 grid gap-4 not-italic">
          {[
            {
              Icon: FaPhone,
              label: site.contact.info.phone,
              value: site.phone,
              href: `tel:${site.phone.replace(/\D/g, "")}`,
            },
            {
              Icon: FaEnvelope,
              label: site.contact.info.email,
              value: site.email,
              href: `mailto:${site.email}`,
            },
            {
              Icon: FaClock,
              label: site.contact.info.hours,
              value: site.hours,
            },
          ].map(({ Icon, label, value, href }) => (
            <div
              key={label}
              className="group flex items-center gap-5 rounded-2xl border border-line bg-bg p-5 shadow-[0_2px_16px] shadow-accent/25 transition hover:-translate-y-0.5 hover:border-accent"
            >
              <span
                aria-hidden
                className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-xl text-white transition group-hover:bg-accent"
              >
                <Icon />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="break-words text-lg font-bold hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-bold">{value}</p>
                )}
              </div>
            </div>
          ))}
        </address>
      </div>
      <ContactForm />
    </section>
  );
}

export const sections: Record<SectionId, () => ReactNode> = {
  hero: Hero,
  ticker: Ticker,
  features: Features,
  solutions: Solutions,
  intro: Intro,
  standard: Standard,
  services: Services,
  results: Results,
  process: Process,
  pricing: Pricing,
  testimonials: Testimonials,
  faq: Faq,
  map: ServiceMap,
  cta: Cta,
  contact: Contact,
};
