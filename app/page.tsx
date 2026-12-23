"use client";

import Window from "@/components/Window";
import { useWindows } from "@/store/windows";

const apps=  [
  { id: "profile", title: "Personal profile" },
  { id: "projects", title: "Projects" },
  { id: "music", title: "Music" },
] as const;

export default function Home() {
  const windows = useWindows((s) => s.windows);
  const open = useWindows((s) => s.open);

  return (
    <main style={{ position: "relative", height: "100vh", overflow: "hidden", background: "#9adcf7" }}>
      {windows.filter((w) => !w.minimised).map((w) => (
        <Window key={w.id} win={w}>
          <p>This is the {w.title} window.</p>
        </Window>
      ))}

      <nav style={{ position: "absolute", bottom: 16, left: 16, display: "flex", gap: 8, zIndex: 9999 }}>
        {apps.map((a) => (
          <button key={a.id} onClick={() => open(a.id, a.title)}>{a.title}</button>
        ))}
      </nav>
    </main>
  );
}
