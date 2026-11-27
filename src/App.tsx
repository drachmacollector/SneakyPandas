import { PandaWarrior } from "./art/PandaWarrior";

export default function App() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, padding: 8, background: "var(--color-shu)" }}>
      {(["studio", "nakul", "siddhi"] as const).map((v) => (
        <PandaWarrior key={v} variant={v} style={{ width: "100%", background: "#d8322a" }} />
      ))}
      {(["studio", "nakul", "siddhi"] as const).map((v) => (
        <PandaWarrior key={v + "a"} variant={v} armored style={{ width: "100%" }} />
      ))}
    </div>
  );
}
