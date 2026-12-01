// Dev-only art sheet: every panda bare + armoured, and the logo. Not built.
import { createRoot } from "react-dom/client";
// @ts-expect-error CSS is loaded by the bundler.
import "../src/index.css";
import { PandaWarrior } from "../src/art/PandaWarrior";
import { Mon } from "../src/art/Mon";

const v = ["studio", "nakul", "siddhi"] as const;
createRoot(document.getElementById("root")!).render(
  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, padding: 8, background: "var(--color-shu)" }}>
    {v.map((x) => (
      <PandaWarrior key={x} variant={x} style={{ width: "100%" }} />
    ))}
    <div style={{ display: "grid", placeItems: "center", background: "var(--color-paper)" }}>
      <Mon kind="studio" style={{ width: "70%" }} />
    </div>
    {v.map((x) => (
      <PandaWarrior key={x + "a"} variant={x} armored style={{ width: "100%" }} />
    ))}
    <div style={{ display: "grid", placeItems: "center" }}>
      <img src="/favicon.svg" style={{ width: 64 }} />
    </div>
  </div>,
);
