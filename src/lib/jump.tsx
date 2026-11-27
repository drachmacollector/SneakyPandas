import { createContext, useCallback, useContext, useRef, type ReactNode } from "react";
import { scrollToTarget } from "./scroll";

/**
 * One page, many destinations. `jump()` asks the curtain to cover the
 * screen, moves the scroll while covered, then lets the curtain lift.
 * `glide()` is the plain smooth scroll for short hops (nav links).
 */
export type Dest = "top" | "nakul" | "siddhi" | "masters" | "conquests" | "pact";

type Curtain = (move: () => void, dest: Dest) => void;
type Ctx = { jump: (d: Dest) => void; glide: (d: Dest) => void; registerCurtain: (c: Curtain) => void };

const JumpCtx = createContext<Ctx | null>(null);

const target = (d: Dest) => (d === "top" ? 0 : `#${d}`);
const setHash = (d: Dest) => history.replaceState(null, "", d === "top" ? location.pathname : `#${d}`);
/** a founder destination also asks Meet the masters to open that profile */
const openFounder = (d: Dest) => {
  if (d === "nakul" || d === "siddhi") window.dispatchEvent(new CustomEvent("sp:founder", { detail: d }));
};

export function JumpProvider({ children }: { children: ReactNode }) {
  const curtain = useRef<Curtain | null>(null);

  const glide = useCallback((d: Dest) => {
    scrollToTarget(target(d));
    setHash(d);
    openFounder(d);
  }, []);

  const jump = useCallback((d: Dest) => {
    const move = () => {
      scrollToTarget(target(d), true);
      setHash(d);
      window.dispatchEvent(new Event("sp:jump"));
      openFounder(d);
    };
    if (curtain.current) curtain.current(move, d);
    else move();
  }, []);

  return (
    <JumpCtx.Provider value={{ jump, glide, registerCurtain: (c) => (curtain.current = c) }}>{children}</JumpCtx.Provider>
  );
}

export function useJump() {
  const ctx = useContext(JumpCtx);
  if (!ctx) throw new Error("useJump outside JumpProvider");
  return ctx;
}
