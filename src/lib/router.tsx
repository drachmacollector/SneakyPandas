import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { scrollToTarget } from "./scroll";

/**
 * A three-route router (/, /nakul, /siddhi). Navigation runs through a
 * curtain: `go()` asks the Transition to cover the screen, swaps the route
 * while covered, then lets the curtain lift.
 */
export type Route = "home" | "nakul" | "siddhi";

export const paths: Record<Route, string> = { home: "/", nakul: "/nakul", siddhi: "/siddhi" };

const fromPath = (p: string): Route => (p.startsWith("/nakul") ? "nakul" : p.startsWith("/siddhi") ? "siddhi" : "home");

type Curtain = (swap: () => void, label: Route) => void;

type Ctx = {
  route: Route;
  go: (to: Route, hash?: string) => void;
  registerCurtain: (c: Curtain) => void;
  /** increments on each swap so pages can remount + replay intros */
  visit: number;
};

const RouterCtx = createContext<Ctx | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => fromPath(window.location.pathname));
  const [visit, setVisit] = useState(0);
  const curtain = useRef<Curtain | null>(null);

  const swapTo = useCallback((to: Route, hash?: string, push = true) => {
    if (push) window.history.pushState({}, "", paths[to] + (hash ? `#${hash}` : ""));
    setRoute(to);
    setVisit((v) => v + 1);
    window.dispatchEvent(new Event("sp:route"));
  }, []);

  const go = useCallback(
    (to: Route, hash?: string) => {
      if (to === route && !hash) return;
      if (to === route && hash) {
        scrollToTarget(`#${hash}`);
        return;
      }
      const run = () => swapTo(to, hash);
      if (curtain.current) curtain.current(run, to);
      else run();
    },
    [route, swapTo],
  );

  useEffect(() => {
    const onPop = () => {
      const to = fromPath(window.location.pathname);
      const run = () => swapTo(to, undefined, false);
      if (curtain.current) curtain.current(run, to);
      else run();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [swapTo]);

  useEffect(() => {
    const titles: Record<Route, string> = {
      home: "SneakyPandas — a two-panda web studio",
      nakul: "Nakul Bhadade — SneakyPandas",
      siddhi: "Siddhi Dhoke — SneakyPandas",
    };
    document.title = titles[route];
  }, [route]);

  return (
    <RouterCtx.Provider
      value={{
        route,
        go,
        visit,
        registerCurtain: (c) => {
          curtain.current = c;
        },
      }}
    >
      {children}
    </RouterCtx.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterCtx);
  if (!ctx) throw new Error("useRouter outside RouterProvider");
  return ctx;
}

/** An <a> that routes through the curtain but still works as a real link. */
export function Link({
  to,
  hash,
  children,
  className,
  onClick,
  ...rest
}: {
  to: Route;
  hash?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  const { go } = useRouter();
  return (
    <a
      href={paths[to] + (hash ? `#${hash}` : "")}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        go(to, hash);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
