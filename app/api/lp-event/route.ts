import { NextRequest, NextResponse } from "next/server";
import { formatIsoWeekKey } from "../../../lib/ab/iso-week";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_VARIANTS = ["A", "B"] as const;
const ALLOWED_TYPES = ["impression", "click"] as const;
const ALLOWED_STORES = ["appstore", "googleplay"] as const;

// 検証用LP（app/service/products/{kumeru,deadline,billing}）のイベント。A/B のイベントとは lp の有無で見分ける
const LP_IDS = ["kumeru", "deadline", "billing"] as const;
const ALLOWED_VALIDATION_TYPES = ["view", "cta_click", "form_start", "submit"] as const;
const ALLOWED_CTA_POSITIONS = ["header", "hero", "solution", "pricing", "band", "sticky", "bespoke"] as const;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

/**
 * utm など任意文字列は、長さと制御文字を落としてから外部に流す。
 * 先頭が = + - @ の値は、スプレッドシートで数式として実行されないよう ' を付けて文字列にする。
 */
function cleanText(value: unknown, max: number): string {
  if (value == null) return "";
  // eslint-disable-next-line no-control-regex
  const text = String(value).replace(/[\u0000-\u001f\u007f]/g, "").slice(0, max);
  return /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
}

export async function POST(req: NextRequest) {
  const endpoint = process.env.LP_EVENT_ENDPOINT_URL;
  const token = process.env.LP_EVENT_TOKEN;
  if (!endpoint || !token) {
    // 計測設定が無くてもユーザー体験を壊さないため 204 を返す
    console.warn("[lp-event] LP_EVENT_ENDPOINT_URL / LP_EVENT_TOKEN not configured");
    return new NextResponse(null, { status: 204 });
  }

  // sendBeacon は text/plain で送るため text() で読む
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(await req.text());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 検証用LPのイベント（A/B のイベントには lp が無いので、既存の処理には影響しない）
  if (body.lp !== undefined) {
    return forwardValidationEvent(endpoint, token, body);
  }

  // 受け取った値はそのまま外部に流さず、許可値と照合する（contact/route.ts と同じ方針）
  const variant = String(body.variant ?? "");
  const type = String(body.type ?? "");
  const rawStore = body.store == null ? "" : String(body.store);

  if (!(ALLOWED_VARIANTS as readonly string[]).includes(variant)) {
    return NextResponse.json({ error: "Invalid variant" }, { status: 400 });
  }
  if (!(ALLOWED_TYPES as readonly string[]).includes(type)) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }
  const store =
    type === "click" && (ALLOWED_STORES as readonly string[]).includes(rawStore) ? rawStore : "";
  if (type === "click" && !store) {
    return NextResponse.json({ error: "Invalid store" }, { status: 400 });
  }

  // ISO週キーは "YYYY-Www" のみ許可（任意文字列をシートに書かせない）
  const isoWeek = String(body.isoWeek ?? "");
  if (!/^\d{4}-W\d{2}$/.test(isoWeek)) {
    return NextResponse.json({ error: "Invalid isoWeek" }, { status: 400 });
  }

  const path = cleanText(body.path, 200);
  const referrer = cleanText(body.referrer, 300);
  const device = body.device === "mobile" ? "mobile" : "desktop";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Apps Script の /exec は 302 で googleusercontent に飛ぶため follow が必要
      redirect: "follow",
      body: JSON.stringify({
        token,
        event: { isoWeek, variant, type, store: store || "―", path, referrer, device },
      }),
    });
    if (!res.ok) {
      console.error("[lp-event] GAS responded", res.status);
    }
  } catch (e) {
    // 計測の失敗はユーザーに影響させない
    console.error("[lp-event] forward failed:", e);
  }

  return new NextResponse(null, { status: 204 });
}

async function forwardValidationEvent(
  endpoint: string,
  token: string,
  body: Record<string, unknown>,
): Promise<NextResponse> {
  const lp = String(body.lp ?? "");
  const type = String(body.type ?? "");
  if (!(LP_IDS as readonly string[]).includes(lp)) {
    return NextResponse.json({ error: "Invalid lp" }, { status: 400 });
  }
  if (!(ALLOWED_VALIDATION_TYPES as readonly string[]).includes(type)) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }
  const rawCta = body.cta == null ? "" : String(body.cta);
  const cta =
    type === "cta_click" && (ALLOWED_CTA_POSITIONS as readonly string[]).includes(rawCta) ? rawCta : "";
  if (type === "cta_click" && !cta) {
    return NextResponse.json({ error: "Invalid cta" }, { status: 400 });
  }

  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) utm[key] = cleanText(body[key], 100);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      body: JSON.stringify({
        token,
        event: {
          // 既存の列（isoWeek / variant / type / store / path / referrer / device）に合わせて送る。
          // variant を "lp:{id}" にして、A/B の "A" / "B" と混ざらないようにする
          isoWeek: formatIsoWeekKey(),
          variant: `lp:${lp}`,
          type,
          store: cta || "―",
          path: cleanText(body.path, 200),
          referrer: cleanText(body.referrer, 300),
          device: body.device === "mobile" ? "mobile" : "desktop",
          ...utm,
        },
      }),
    });
    if (!res.ok) {
      console.error("[lp-event] GAS responded", res.status);
    }
  } catch (e) {
    console.error("[lp-event] forward failed:", e);
  }

  return new NextResponse(null, { status: 204 });
}
