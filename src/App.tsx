import { memo, useCallback, useEffect, useLayoutEffect, useState } from "react";
import { JumpProvider } from "./lib/jump";
import { lockScroll, scrollToTarget, startScroll } from "./lib/scroll";
import { ScrollTrigger } from "./lib/gsap";
import { Nav } from "./chrome/Nav";
import { Cursor } from "./chrome/Cursor";
import { Transition } from "./chrome/Transition";
import { Footer } from "./chrome/Footer";
import { Home } from "./pages/Home";
import { LoadingScreen } from "./chrome/LoadingScreen";

/** Memoised: removing the loader must not re-render the page mid-entrance. */
const Page = memo(function Page() {
  return (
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
  );
});

export default function App() {
  // the page is mounted from the start, underneath the loader
  const [loading, setLoading] = useState(true);
  const onDone = useCallback(() => setLoading(false), []);

  useEffect(() => {
    startScroll();
    if (document.documentElement.classList.contains("is-loading")) lockScroll(true);
    // fonts change line breaks → re-measure every trigger once they land,
    // then honour a deep link like /#nakul
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
      const h = window.location.hash;
      if (h && document.querySelector(h)) setTimeout(() => scrollToTarget(h, true), 300);
    });
  }, []);

  // the class (see index.css) and the scroll lock come off in one step, so the
  // scrollbar returns into the space kept for it and nothing shifts
  useLayoutEffect(() => {
    lockScroll(loading);
    document.documentElement.classList.toggle("is-loading", loading);
  }, [loading]);

  return (
    <>
      <div inert={loading}>
        <Page />
      </div>
      {loading && <LoadingScreen onComplete={onDone} />}
    </>
  );
}
