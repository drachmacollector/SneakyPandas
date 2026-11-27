import { useEffect, useLayoutEffect } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { startScroll } from "./lib/scroll";
import { ScrollTrigger } from "./lib/gsap";
import { Nav } from "./chrome/Nav";
import { Cursor } from "./chrome/Cursor";
import { Transition } from "./chrome/Transition";
import { Footer } from "./chrome/Footer";
import { Home } from "./pages/Home";
import { Founder } from "./pages/Founder";

function Pages() {
  const { route, visit } = useRouter();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  // fonts change line breaks → re-measure every trigger once they land
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (visit === 0 && window.location.hash) {
      const h = window.location.hash;
      setTimeout(() => document.querySelector(h)?.scrollIntoView(), 400);
    }
  }, [visit]);

  return (
    <main id="main" key={`${route}-${visit}`}>
      {route === "home" ? <Home /> : <Founder id={route} />}
    </main>
  );
}

export default function App() {
  useEffect(() => {
    startScroll();
  }, []);

  return (
    <RouterProvider>
      <a href="#main" className="t-label sr-only z-[200] bg-ink p-3 text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Nav />
      <Pages />
      <Footer />
      <Transition />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </RouterProvider>
  );
}
