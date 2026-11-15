import type { Content } from "@/data";

export function Header({ c }: { c: Content }) {
  const isKorean = c.idPrefix !== "";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 md:flex-nowrap md:px-10">
        <a
          href={`#${c.idPrefix}top`}
          className="text-sm font-semibold uppercase tracking-[0.18em] text-paper transition-opacity hover:opacity-60"
        >
          {c.site.name}
        </a>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto md:order-none md:ml-auto md:w-auto md:gap-8"
        >
          {c.navItems.map((item) => (
            <a
              key={item.id}
              href={`#${c.idPrefix}${item.id}`}
              className="shrink-0 text-xs uppercase tracking-[0.14em] text-paper/70 transition-colors hover:text-paper md:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Language switch. The click is handled by the inline script in layout.tsx. */}
        <button
          type="button"
          data-lang-switch
          aria-label={c.ui.switchLabel}
          className="flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-paper/25 px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-paper"
        >
          <span className={isKorean ? "text-paper" : "text-grey"}>KO</span>
          <span aria-hidden="true" className="text-grey">/</span>
          <span className={isKorean ? "text-grey" : "text-paper"}>EN</span>
        </button>
      </div>
    </header>
  );
}
