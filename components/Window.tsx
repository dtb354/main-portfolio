"use client";
import type { ReactNode } from "react";
import { type Win, useWindows } from "@/store/windows";
import { Rnd } from "react-rnd";
import styles from "./Window.module.css"

export default function Window({ win, children }: { win: Win; children: ReactNode }) {
    const close = useWindows((s) => s.close);
    const focus = useWindows((s) => s.focus);
    const update = useWindows((s) => s.update);

    return (
    <Rnd
      className={styles.window}
      style={{ zIndex: win.z }}
      position={{ x: win.x, y: win.y }}
      size={{ width: win.width, height: win.height }}
      minWidth={320}
      minHeight={200}
      bounds="parent"
      dragHandleClassName={styles.titlebar}
      cancel=".window-controls"
      onMouseDown={() => focus(win.id)}
      onDragStop={(_e, d) => update(win.id, { x: d.x, y: d.y })}
      onResizeStop={(_e, _dir, el, _delta, pos) =>
        update(win.id, { width: el.offsetWidth, height: el.offsetHeight, ...pos })
      }
    >
      <div className={styles.frame}>
        <header className={styles.titlebar}>
          <span>{win.title}</span>
          <div className="window-controls">
            <button aria-label="Minimise" onClick={() => update(win.id, { minimised: true })}>–</button>
            <button aria-label="Close" onClick={() => close(win.id)}>×</button>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </Rnd>
  );

}