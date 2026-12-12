import type { Content, Credit } from "@/data";
import { ImagePlaceholder } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";

type P = { c: Content };

/* ---------- shared photo: real image when a path is set, placeholder otherwise ---------- */

function Photo({
  src,
  alt,
  label,
  ratio,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  label: string;
  ratio: string;
  className?: string;
  eager?: boolean;
}) {
  if (!src) return <ImagePlaceholder label={label} ratio={ratio} className={className} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`${ratio} w-full bg-surface object-cover ${className}`}
    />
  );
}

/* ---------- shared heading ---------- */

function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 md:mb-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
        {index} — {label}
      </p>
      <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        {children}
      </h2>
    </div>
  );
}

function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`border-t border-line px-5 py-24 md:px-10 md:py-36 ${className}`}
    >
      <div className="mx-auto max-w-[1440px]">{children}</div>
    </section>
  );
}

/* ---------- 01 Hero ---------- */

export function Hero({ c }: P) {
  return (
    <section
      id={c.idPrefix + "top"}
      aria-labelledby="hero-heading"
      className="relative px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-10 md:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
            {c.idPrefix ? `${c.site.nameKorean} · ` : ""}
            {c.site.title}
          </p>
          <h1
            id="hero-heading"
            className="text-[18vw] font-semibold uppercase leading-[0.86] tracking-[-0.03em] md:text-[clamp(5rem,9.5vw,11rem)]"
          >
            Yangrae
            <br />
            Cho
          </h1>
          <p className="text-2xl font-medium leading-snug tracking-tight md:text-4xl md:leading-[1.15]">
            {c.site.heroHeadline}
          </p>
          <p className="max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">
            {c.site.heroText}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`#${c.idPrefix}work`}
              className="inline-flex h-12 items-center rounded-full bg-paper px-6 text-sm font-medium text-ink transition-opacity hover:opacity-85"
            >
              {c.ui.exploreWork}
            </a>
            <a
              href={`#${c.idPrefix}contact`}
              className="inline-flex h-12 items-center rounded-full border border-paper/30 px-6 text-sm font-medium text-paper transition-colors hover:border-paper"
            >
              {c.ui.getInTouch}
            </a>
          </div>
        </div>

        <div className="md:col-span-4 md:mt-24">
          <Photo src={c.site.images.hero} alt={c.ui.heroAlt} label={c.ui.heroPhoto} ratio="aspect-[3/4]" eager />
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 Selected Works (music credits) ---------- */

function CreditCard({ credit, ui }: { credit: Credit; ui: Content["ui"] }) {
  return (
    <li className="group flex flex-col gap-4">
      {credit.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={credit.cover}
          alt={`${credit.artist} — ${credit.title} ${ui.artwork}`}
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <ImagePlaceholder
          label={`${credit.artist} — ${ui.artwork}`}
          ratio="aspect-square"
          className="transition-colors group-hover:bg-[#2a2c30]"
        />
      )}
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold tracking-tight">{credit.artist}</h3>
        <p className="text-paper/85">{credit.title}</p>
        <p className="text-xs uppercase tracking-[0.12em] text-grey">
          {credit.role}
          {credit.year ? ` · ${credit.year}` : ""}
        </p>
        {credit.note ? (
          <p className="text-xs text-grey">{credit.note}</p>
        ) : null}
        {credit.link ? (
          <a
            href={credit.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 w-fit text-xs underline underline-offset-4 hover:opacity-70"
          >
            {ui.listen}
          </a>
        ) : null}
      </div>
    </li>
  );
}

export function SelectedWorks({ c }: P) {
  return (
    <Section id={c.idPrefix + "work"}>
      <Reveal>
        <SectionHeading index="02" label={c.ui.labels.music}>
          {c.musicSummary.heading}
        </SectionHeading>
      </Reveal>

      <Reveal className="mb-16 grid gap-8 md:grid-cols-12">
        <p className="text-xl font-medium leading-snug md:col-span-5 md:text-2xl">
          {c.musicSummary.umbrella}
        </p>
        <div className="md:col-span-6 md:col-start-7">
          <p className="text-base leading-relaxed text-paper/75">
            {c.musicSummary.intro}
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-grey">
            {c.musicSummary.stats.map((stat) => (
              <li key={stat}>— {stat}</li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal>
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {c.musicCredits.map((credit) => (
            <CreditCard key={credit.id} credit={credit} ui={c.ui} />
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-20 border-t border-line pt-8">
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm uppercase tracking-[0.14em] text-paper/80 transition-colors hover:text-paper">
            <span>{c.ui.additionalCredits}</span>
            <span aria-hidden="true" className="font-mono transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <ul className="mt-8 flex flex-col divide-y divide-line">
            {c.secondaryCredits.map((credit) => (
              <li
                key={credit.id}
                className="grid gap-2 py-5 md:grid-cols-12 md:gap-6"
              >
                <p className="font-medium md:col-span-4">{credit.artist}</p>
                <p className="text-paper/85 md:col-span-4">
                  {credit.title}
                  {credit.pending ? (
                    <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.1em] text-grey">
                      {c.ui.toBeConfirmed}
                    </span>
                  ) : null}
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-grey md:col-span-4 md:text-right">
                  {credit.role}
                </p>
                {credit.note ? (
                  <p className="text-xs text-grey md:col-span-12">{credit.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      </Reveal>
    </Section>
  );
}

/* ---------- 03 DJ & Live Performance ---------- */

export function Performance({ c }: P) {
  return (
    <Section id={c.idPrefix + "performance"}>
      <Reveal>
        <SectionHeading index="03" label={c.ui.labels.performance}>
          {c.performance.heading}
        </SectionHeading>
      </Reveal>

      <Reveal className="grid gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <p className="text-xl leading-snug md:text-2xl">{c.performance.intro}</p>
          {c.performance.note ? (
            <p className="text-sm leading-relaxed text-grey">{c.performance.note}</p>
          ) : null}
          <Photo src={c.site.images.performance} alt={c.ui.liveAlt} label={c.ui.livePhoto} ratio="aspect-[4/3]" className="mt-4" />
        </div>

        <ul className="md:col-span-6 md:col-start-7 divide-y divide-line border-y border-line">
          {c.performance.venues.map((venue) => (
            <li
              key={venue.name}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="flex flex-col gap-1">
                <p className="text-xl font-medium tracking-tight md:text-2xl">
                  {venue.name}
                </p>
                {venue.detail ? (
                  <p className="text-xs uppercase tracking-[0.12em] text-grey">
                    {venue.detail}
                  </p>
                ) : null}
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-paper/60">
                {venue.location}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/* ---------- 04 International Music Projects ---------- */

export function International({ c }: P) {
  return (
    <Section id={c.idPrefix + "international"}>
      <Reveal>
        <SectionHeading index="04" label={c.ui.labels.international}>
          {c.internationalProjects.heading}
        </SectionHeading>
      </Reveal>

      <Reveal className="grid gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-8 md:col-span-5">
          <p className="text-xl leading-snug md:text-2xl">
            {c.internationalProjects.description}
          </p>
          <ul className="flex flex-col gap-2 text-sm text-grey">
            {c.internationalProjects.positioning.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>

        <ul className="md:col-span-6 md:col-start-7 divide-y divide-line border-y border-line">
          {c.internationalProjects.projects.map((project) => (
            <li
              key={project.title}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <p className="text-lg font-medium tracking-tight md:text-xl">
                {project.title}
              </p>
              <p className="text-xs uppercase tracking-[0.12em] text-grey">
                {project.role}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/* ---------- 05 Creative Projects & Business ---------- */

export function Creative({ c }: P) {
  const { vibelab, events, saba, sound } = c.creativeProjects;

  return (
    <Section id={c.idPrefix + "projects"}>
      <Reveal>
        <SectionHeading index="05" label={c.ui.labels.projects}>
          {c.creativeProjects.heading}
        </SectionHeading>
      </Reveal>

      {/* VibeLab — primary creative project, typographic (no image) */}
      <Reveal className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="flex flex-col gap-6 md:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
            {c.ui.vibelabKicker}
          </p>
          <h3 className="text-5xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
            VibeLab
            <br />
            Music
          </h3>
          <p className="text-xs uppercase tracking-[0.12em] text-paper/70">
            {vibelab.roles}
          </p>
          {c.site.contact.vibelab ? (
            <a
              href={c.site.contact.vibelab}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm underline underline-offset-4 hover:opacity-70"
            >
              {c.ui.visitVibelab}
            </a>
          ) : (
            <p className="text-xs text-grey">{c.ui.vibelabLinkPending}</p>
          )}
        </div>
        <div className="flex flex-col gap-8 md:col-span-5 md:col-start-8 md:pt-10">
          <p className="text-lg leading-relaxed text-paper/85 md:text-xl md:leading-relaxed">
            {vibelab.description}
          </p>
          <ul className="flex flex-col divide-y divide-line border-y border-line text-sm text-paper/80">
            {vibelab.skills.map((skill) => (
              <li key={skill} className="py-3">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <dl className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
          {vibelab.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="order-2 text-sm text-grey">{stat.label}</dt>
              <dd className="order-1 text-5xl font-semibold tracking-tight md:text-7xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* Secondary creative entries — concise, no invented case studies */}
      <Reveal className="mt-24 grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
            {c.ui.eventsKicker}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight">{events.title}</h3>
          <p className="text-xs uppercase tracking-[0.12em] text-paper/70">{events.roles}</p>
          <p className="text-sm leading-relaxed text-paper/75">{events.description}</p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
            {c.ui.marketingKicker}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight">{saba.title}</h3>
          <p className="text-xs uppercase tracking-[0.12em] text-paper/70">
            {saba.roles} · {saba.period}
          </p>
          <p className="text-sm leading-relaxed text-paper/75">{saba.description}</p>
          <dl className="mt-3 grid grid-cols-3 gap-4 border-t border-line pt-5">
            {saba.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-xs leading-snug text-grey">{stat.label}</dt>
                <dd className="order-1 text-2xl font-semibold tracking-tight md:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      {/* Sound design — commercial sample production */}
      <Reveal className="mt-24 grid gap-12 border-t border-line pt-12 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
            {c.ui.soundKicker}
          </p>
          <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{sound.title}</h3>
          <p className="text-xs uppercase tracking-[0.12em] text-paper/70">{sound.roles}</p>
          <p className="text-base leading-relaxed text-paper/75">{sound.description}</p>
          <p className="text-sm text-grey">
            {sound.skills.join(" · ")}
          </p>
          <p className="text-sm text-grey">{c.ui.tools}: {sound.tools.join(" · ")}</p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <Photo src={c.site.images.novation} alt={c.ui.novationArtwork} label={c.ui.novationArtwork} ratio="aspect-square" />
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- 06 Education & Workshops ---------- */

export function Education({ c }: P) {
  return (
    <Section id={c.idPrefix + "education"}>
      <Reveal>
        <SectionHeading index="06" label={c.ui.labels.education}>
          {c.education.heading}
        </SectionHeading>
      </Reveal>

      <Reveal className="grid gap-12 md:grid-cols-12">
        <ul className="md:col-span-6 divide-y divide-line border-y border-line">
          {c.education.teaching.map((item) => (
            <li
              key={item.org}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <p className="text-lg font-medium tracking-tight md:text-xl">{item.org}</p>
              <p className="text-xs uppercase tracking-[0.12em] text-grey">{item.role}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-8 md:col-span-5 md:col-start-8">
          <p className="text-base leading-relaxed text-paper/75">
            {c.education.aceStudio}
          </p>
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
              {c.ui.additionalExperience}
            </p>
            <ul className="flex flex-col gap-2 text-sm text-paper/80">
              {c.education.additional.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- 07 Selected Collaborations ---------- */

export function Collaborations({ c }: P) {
  return (
    <Section id={c.idPrefix + "collaborations"}>
      <Reveal>
        <p className="mb-10 font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
          {c.ui.collaborationsKicker}
        </p>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {c.collaborations.map((group) => (
            <div key={group.label} className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.12em] text-grey">{group.label}</p>
              <ul className="flex flex-col gap-2 text-sm text-paper/85">
                {group.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-grey">
          {c.ui.collaborationsNote}
        </p>
      </Reveal>
    </Section>
  );
}

/* ---------- 08 About ---------- */

export function About({ c }: P) {
  return (
    <Section id={c.idPrefix + "about"}>
      <Reveal>
        <SectionHeading index="07" label={c.ui.labels.about}>
          {c.about.heading}
        </SectionHeading>
      </Reveal>

      <Reveal className="grid gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-7">
          {c.about.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-paper/85 md:text-xl md:leading-relaxed">
              {paragraph}
            </p>
          ))}
          <div className="mt-4">
            {c.site.cvHref ? (
              <a
                href={c.site.cvHref}
                className="inline-flex h-11 items-center rounded-full border border-paper/30 px-5 text-sm transition-colors hover:border-paper"
              >
                {c.ui.downloadCv}
              </a>
            ) : (
              <p className="text-xs text-grey">{c.ui.cvPending}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-12 md:col-span-4 md:col-start-9">
          <div className="flex flex-col gap-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
              {c.ui.expertise}
            </p>
            {c.about.expertise.map((area) => (
              <div key={area.title} className="flex flex-col gap-1 border-t border-line pt-4">
                <h3 className="text-base font-semibold tracking-tight">{area.title}</h3>
                <p className="text-sm leading-relaxed text-paper/70">{area.items}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
              {c.ui.educationKicker}
            </p>
            <ul className="flex flex-col gap-4">
              {c.about.education.map((item) => (
                <li key={item.school} className="flex flex-col gap-0.5">
                  <p className="font-medium">{item.school}</p>
                  <p className="text-sm text-paper/70">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-grey">
              {c.ui.military}
            </p>
            <p className="text-sm text-paper/85">{c.about.military.detail}</p>
            {c.about.military.note ? (
              <p className="text-xs text-grey">{c.about.military.note}</p>
            ) : null}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- 09 Contact ---------- */

function ContactLink({
  label,
  value,
  href,
  pending,
}: {
  label: string;
  value: string;
  href: string;
  pending: string;
}) {
  return (
    <div className="flex flex-col gap-1 border-t border-line py-5">
      <p className="text-xs uppercase tracking-[0.12em] text-grey">{label}</p>
      {value && href ? (
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="w-fit text-xl font-medium tracking-tight underline-offset-4 transition-opacity hover:underline md:text-2xl"
        >
          {value}
        </a>
      ) : (
        <p className="text-lg text-grey">{label} — {pending}</p>
      )}
    </div>
  );
}

export function Contact({ c }: P) {
  const { contact } = c.site;
  const enquiries = c.ui.enquiries;

  return (
    <Section id={c.idPrefix + "contact"}>
      <Reveal>
        <SectionHeading index="08" label={c.ui.labels.contact}>
          {c.ui.contactHeading}
        </SectionHeading>
      </Reveal>

      <Reveal className="grid gap-16 md:grid-cols-12">
        <div className="flex flex-col gap-8 md:col-span-6">
          <p className="text-2xl leading-snug md:text-3xl">
            {c.ui.contactLead}
          </p>
          <ul className="flex flex-col gap-2 text-sm text-paper/80">
            {enquiries.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col md:col-span-5 md:col-start-8">
          <ContactLink
            pending={c.ui.toBeAdded}
            label={c.ui.email}
            value={contact.email}
            href={contact.email ? `mailto:${contact.email}` : ""}
          />
          <ContactLink
            pending={c.ui.toBeAdded}
            label={c.ui.instagram}
            value={contact.instagram ? contact.instagramHandle : ""}
            href={contact.instagram}
          />
          <ContactLink
            pending={c.ui.toBeAdded}
            label={c.ui.linkedin}
            value={contact.linkedin ? contact.linkedinName : ""}
            href={contact.linkedin}
          />
          <ContactLink
            pending={c.ui.toBeAdded}
            label={c.ui.vibelabLabel}
            value={contact.vibelab ? contact.vibelabHandle : ""}
            href={contact.vibelab}
          />
          {contact.musicLinks.map((link) => (
            <ContactLink pending={c.ui.toBeAdded} key={link.href} label={link.label} value={link.label} href={link.href} />
          ))}
          <div className="border-t border-line" />
        </div>
      </Reveal>
    </Section>
  );
}
