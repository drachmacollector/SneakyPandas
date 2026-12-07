import { useCallback, useEffect, useState } from "react";
import { JumpProvider } from "./lib/jump";
import { scrollToTarget, startScroll } from "./lib/scroll";
import { ScrollTrigger } from "./lib/gsap";
import { Nav } from "./chrome/Nav";
import { Cursor } from "./chrome/Cursor";
import { Transition } from "./chrome/Transition";
import { Footer } from "./chrome/Footer";
import { Home } from "./pages/Home";
import { LoadingScreen } from "./chrome/LoadingScreen";

export default function App() {
  // `ready`: the page is mounted (under the loader); `loading`: the loader is still on screen
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const onReveal = useCallback(() => setReady(true), []);
  const onDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    startScroll();
  }, []);

  useEffect(() => {
    if (!ready) return;
    // fonts change line breaks → re-measure every trigger once they land,
    // then honour a deep link like /#nakul
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
      const h = window.location.hash;
      if (h && document.querySelector(h)) setTimeout(() => scrollToTarget(h, true), 300);
    });
  }, [ready]);

  return (
    <>
      {ready && (
        <JumpProvider>
          <a href="#main" className="t-label sr-only z-[200] bg-ink p-3 text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
            Skip to content
          </a>
          <Nav />
          <main id="main" className="overflow-x-clip">
            <Home />
          </main>
          <Footer />
          <Transition />
          <Cursor />
          <div className="grain" aria-hidden="true" />
        </JumpProvider>
      )}
      {loading && <LoadingScreen onReveal={onReveal} onComplete={onDone} />}
    </>
  );
}
