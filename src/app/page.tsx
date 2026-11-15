import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  About,
  Collaborations,
  Contact,
  Creative,
  Education,
  Hero,
  International,
  Performance,
  SelectedWorks,
} from "@/components/sections";
import { content, languages } from "@/data";

// Both languages are rendered; CSS shows the one matching <html data-lang>.
export default function Home() {
  return (
    <>
      {languages.map((lang) => {
        const c = content[lang];
        return (
          <div key={lang} lang={lang} data-lang-pane={lang} className="flex flex-1 flex-col">
            <a
              href={`#${c.idPrefix}work`}
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
            >
              {c.ui.skip}
            </a>
            <Header c={c} />
            <main className="flex flex-1 flex-col">
              <Hero c={c} />
              <SelectedWorks c={c} />
              <Performance c={c} />
              <International c={c} />
              <Creative c={c} />
              <Education c={c} />
              <Collaborations c={c} />
              <About c={c} />
              <Contact c={c} />
            </main>
            <Footer c={c} />
          </div>
        );
      })}
    </>
  );
}
