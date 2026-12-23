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
          style={{ zIndex: win.z }}
          position={{ x: win.x, y: win.y }}
          size={{ width: win.width, height: win.height }}
          minWidth={320}
          minHeight={200}
          bounds="parent"
          dragHandleClassName={styles["aero-titlebar"]}
          cancel="button"
          onMouseDown={() => focus(win.id)}
          onDragStop={(_e, d) => update(win.id, { x: d.x, y: d.y })}
          onResizeStop={(_e, _dir, el, _delta, pos) =>
            update(win.id, { width: el.offsetWidth, height: el.offsetHeight, ...pos })
          }
        >

        <div className={styles["aero-window"]}>
            <div className={styles["aero-titlebar"]}>
                <svg className={styles["aero-titlebar-icon"]} width="16" height="16" viewBox="0 0 16 16" fill="none"
                     aria-hidden="true">
                    <rect x="1" y="1" width="14" height="14" rx="2" fill="#4a90d9"/>
                    <rect x="4" y="4" width="8" height="1.5" rx="0.75" fill="#fff"/>
                    <rect x="4" y="7" width="8" height="1.5" rx="0.75" fill="#fff"/>
                    <rect x="4" y="10" width="5" height="1.5" rx="0.75" fill="#fff"/>
                </svg>
                <span className={styles["aero-titlebar-text"]}>{win.title}</span>
                <div className={styles["aero-caption"]}>
                    <button className={styles["close"]} type="button" aria-label="Close" onClick={() => close(win.id)} />
                </div>
            </div>
            <div className={styles["aero-body"]}>{children}</div>
        </div>
    </Rnd>
    );

}