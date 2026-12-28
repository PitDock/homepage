"use client";

import { useEffect, useState } from "react";
import lp from "./lp.module.css";

/** ヘッダーの外枠。overHero のとき、少しスクロールするまで透明（data-clear）にする */
export function HeaderFrame({ overHero = false, children }: { overHero?: boolean; children: React.ReactNode }) {
  const [clear, setClear] = useState(overHero);

  useEffect(() => {
    if (!overHero) return;
    const update = () => setClear(window.scrollY < 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overHero]);

  return (
    <header className={lp.header} data-lp-part="header" data-clear={clear ? "true" : undefined}>
      {children}
    </header>
  );
}
