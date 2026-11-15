import type { Content } from "@/data";

export function Footer({ c }: { c: Content }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-10 text-xs text-grey md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {c.site.copyrightYear} {c.site.name}. {c.site.location}.
        </p>
        <p className="font-mono uppercase tracking-[0.12em]">{c.ui.footerTag}</p>
      </div>
    </footer>
  );
}
