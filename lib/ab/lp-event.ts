"use client";

export type LpEvent = {
  isoWeek: string;
  variant: "A" | "B";
  type: "impression" | "click";
  store?: "appstore" | "googleplay";
};

const ENDPOINT = "/api/lp-event";

/** 社内QA・E2E・クローラの混入や、本人が計測を除外している場合は送らない */
function isTrackingDisabled(): boolean {
  if (typeof window === "undefined") return true;
  if (navigator.webdriver) return true;
  if (new URLSearchParams(window.location.search).has("nolog")) return true;
  try {
    if (window.localStorage.getItem("lp_event_optout") === "1") return true;
  } catch {
    /* プライベートモード等で localStorage が使えない場合は続行 */
  }
  return false;
}

function deviceType(): "mobile" | "desktop" {
  return /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) ? "mobile" : "desktop";
}

function post(payload: string): void {
  // プリフライトを避けるため text/plain で送る（APIルート側で req.text() → JSON.parse）
  const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });

  // クリック時の画面遷移でイベントが欠落しないよう sendBeacon を優先
  if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(ENDPOINT, blob)) {
    return;
  }

  void fetch(ENDPOINT, {
    method: "POST",
    body: payload,
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    keepalive: true,
  }).catch(() => {
    /* 計測失敗はユーザー体験に影響させない */
  });
}

export function sendLpEvent(event: LpEvent): void {
  if (isTrackingDisabled()) return;

  post(
    JSON.stringify({
      ...event,
      store: event.store ?? null,
      path: window.location.pathname,
      referrer: document.referrer || "",
      device: deviceType(),
    }),
  );
}

/* =========================================================
   検証用LP（app/service/products/{kumeru,deadline,billing}）
   A/B のイベントと同じ送信先に、LP識別つきで送る
   ========================================================= */

export type ValidationLpEventType = "view" | "cta_click" | "form_start" | "submit";

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const UTM_STORAGE_KEY = "lp_validation_utm";

/** sessionStorage が使えない環境のための控え（このページを開いている間だけ有効） */
let memoryUtm: UtmParams = {};

/**
 * URL の utm_* を sessionStorage に保存する。
 * 広告→LP→（ページ内移動・再読み込み）の間も、フォーム送信時に同じ値を使うため。
 * URL に utm が無いときは、保存済みの値を残す。
 */
export function captureUtm(): UtmParams {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const fromUrl: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 100);
  }
  if (Object.keys(fromUrl).length === 0) return getStoredUtm();
  memoryUtm = fromUrl;
  try {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    /* sessionStorage 不可のときは memoryUtm を使う */
  }
  return fromUrl;
}

export function getStoredUtm(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return memoryUtm;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const result: UtmParams = {};
    for (const key of UTM_KEYS) {
      const value = parsed[key];
      if (typeof value === "string") result[key] = value.slice(0, 100);
    }
    return result;
  } catch {
    return memoryUtm;
  }
}

export function sendValidationLpEvent(event: {
  lp: string;
  type: ValidationLpEventType;
  /** CTA の位置（data-lp-cta の値）。cta_click のときだけ使う */
  cta?: string;
}): void {
  if (isTrackingDisabled()) return;

  post(
    JSON.stringify({
      lp: event.lp,
      type: event.type,
      cta: event.cta ?? null,
      ...getStoredUtm(),
      path: window.location.pathname,
      referrer: document.referrer || "",
      device: deviceType(),
    }),
  );
}
