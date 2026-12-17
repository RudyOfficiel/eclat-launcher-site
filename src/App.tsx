import { ReleaseProvider } from "./lib/release";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Features } from "./components/Features";
import { Gallery } from "./components/Gallery";
import { ReleaseNotes } from "./components/ReleaseNotes";
import { Download } from "./components/Download";
import { Roadmap } from "./components/Roadmap";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <ReleaseProvider>
      <div className="relative min-h-screen bg-bg text-text">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:border focus:border-line-strong focus:bg-panel focus:px-4 focus:py-2 focus:text-sm focus:text-text focus:shadow-lg"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="outline-none">
          <Hero />
          <Stats />
          <Features />
          <Gallery />
          <ReleaseNotes />
          <Download />
          <Roadmap />
          <Faq />
        </main>
        <Footer />
      </div>
    </ReleaseProvider>
  );
}
