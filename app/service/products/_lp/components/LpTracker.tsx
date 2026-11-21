"use client";

import { useEffect } from "react";
import { captureUtm, sendValidationLpEvent } from "../../../../../lib/ab/lp-event";

/**
 * 検証用LPの計測。画面には何も出さない。
 * - view: ページを開いたとき（同じタブ・同じLPでは1回だけ）
 * - cta_click: data-lp-cta を持つ要素（またはその内側）のクリック。位置は属性の値
 * - form_start: フォームに最初にフォーカスしたとき
 * utm_* は URL から取り込んで sessionStorage に保存し、フォーム送信時にも使う。
 */
export default function LpTracker({ lp }: { lp: string }) {
  useEffect(() => {
    captureUtm();

    const viewKey = `lp_validation_view:${lp}`;
    let alreadyViewed = false;
    try {
      alreadyViewed = window.sessionStorage.getItem(viewKey) === "1";
      if (!alreadyViewed) window.sessionStorage.setItem(viewKey, "1");
    } catch {
      /* sessionStorage 不可のときは毎回送る */
    }
    if (!alreadyViewed) sendValidationLpEvent({ lp, type: "view" });

    let formStarted = false;
    const onClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const cta = target.closest("[data-lp-cta]")?.getAttribute("data-lp-cta");
      if (cta) sendValidationLpEvent({ lp, type: "cta_click", cta });
    };
    const onFocusIn = (e: FocusEvent) => {
      if (formStarted) return;
      const target = e.target;
      if (target instanceof Element && target.closest("#form form")) {
        formStarted = true;
        sendValidationLpEvent({ lp, type: "form_start" });
      }
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [lp]);

  return null;
}
