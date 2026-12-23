"use client";

import { useEffect } from "react";
import Window from "@/components/Window";
import { useWindows } from "@/store/windows";
import {apps} from "@/windows";

export default function Home() {
  const windows = useWindows((s) => s.windows);
  const open = useWindows((s) => s.open);
  const fitAll = useWindows((s) => s.fitAll);

  useEffect(() => {
    window.addEventListener("resize", fitAll);
    return () => window.removeEventListener("resize", fitAll);
  }, [fitAll]);

  return (
    <main style={{ position: "relative", height: "100dvh", overflow: "hidden", background: "#9adcf7 url('/frutiger-aero-background.webp') center / cover no-repeat" }}>
      {windows.filter((w) => !w.minimised).map((w) => {
        const app = apps.find((a) => a.id === w.id);
        if (!app) return null;
        return (
          <Window key={w.id} win={w}>
            <app.Content />
          </Window>
        );
      })}

      <nav style={{ position: "absolute", bottom: 16, left: 16, display: "flex", gap: 8, zIndex: 9999 }}>
        {apps.map((a) => (
          <button key={a.id} onClick={() => open(a.id, a.title)}>{a.title}</button>
        ))}
      </nav>
    </main>
  );
}
