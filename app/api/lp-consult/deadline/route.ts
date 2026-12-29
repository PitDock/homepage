import { checkBotId } from "botid/server";
import { NextRequest, NextResponse } from "next/server";
import { hasMailDomain } from "../../../../lib/mail/check-email-domain";
import { slackSafe, slackTextSections } from "../../../../lib/slack/mrkdwn";
import { isLikelyBot } from "../../../../lib/spam/form-guard";
import { getLpAccess } from "../../../service/products/deadline/_data/access";
import { LP_ID, LP_PATH } from "../../../service/products/deadline/_data/config";
import {
  AI_INTEREST_LABEL,
  CONCERN_LABEL,
  CONTACT_METHOD_LABEL,
  CONTACT_METHOD_OPTIONS,
  INDUSTRIES,
  METHOD_OPTIONS,
  PREFERRED_DATE_LABEL,
  SIZE_FIELD,
} from "../../../service/products/deadline/_data/form";
import { sendAutoReply } from "../../../service/products/deadline/_mail/auto-reply";

/**
 * 期限管理のLP（app/service/products/deadline）の無料相談フォーム用API。
 * 一般の無料相談（/api/contact）とは、営業連絡を混ぜないため別経路にしている。
 * Slack通知・自動返信・bot対策・メールドメイン確認は、/api/contact と同じ部品を使う。
 * このパスは instrumentation-client.ts の BotID の対象に登録しておく（ないと常に bot 判定になる）。
 */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

/** 許可値リストと照合して、一致したものだけを返す（ユーザー入力をそのまま通知に埋め込まない） */
function pickAllowed(values: unknown, allowed: readonly string[]): string[] {
  if (!Array.isArray(values)) return [];
  return values.filter((v): v is string => typeof v === "string" && allowed.includes(v));
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function lpIsAvailable(): boolean {
  try {
    return getLpAccess() !== "off";
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  // LP が公開されていない環境では、フォームも受け付けない
  if (!lpIsAvailable()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Vercel BotID（クライアント側の登録は instrumentation-client.ts）。ローカル開発では常に人間と判定される
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json({ error: "Rejected" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    // null や配列も JSON としては正しいため、オブジェクトかどうかまで確認する
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // bot対策（ハニーポット・送信時間）。不合格なら Slack 通知・メール送信を行わずエラーにする
  if (isLikelyBot(body.guard)) {
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }

  const name = text(body.name, 100);
  const company = text(body.company, 100);
  const email = text(body.email, 200);
  const industry = pickAllowed([body.industry], INDUSTRIES)[0] ?? "";
  const employees = pickAllowed([body.employees], SIZE_FIELD.options)[0] ?? "";
  const methods = pickAllowed(body.methods, METHOD_OPTIONS);
  const concern = text(body.concern, 2000);
  const preferredDate = text(body.preferredDate, 500);
  // 任意の「希望の連絡方法」。未選択（値なし・空文字）は可、許可値以外の値は不正として 400
  const rawContactMethod = body.contactMethod ?? "";
  const contactMethod = pickAllowed([rawContactMethod], CONTACT_METHOD_OPTIONS)[0] ?? "";
  if (rawContactMethod !== "" && !contactMethod) {
    return NextResponse.json({ error: "Invalid contactMethod" }, { status: 400 });
  }
  // 任意のチェック「AIオプションにも関心がある」。true のときだけ「あり」。値がない・不正な値は false（エラーにしない）
  const aiInterest = body.aiInterest === true;

  if (!name || !company || !email || !industry || !employees || methods.length === 0 || body.privacy !== true) {
    return NextResponse.json({ error: "Required fields missing" }, { status: 400 });
  }

  // 自動返信メールの送信先になるため、サーバ側でも形式を検証する
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
  }

  // ドメインがメールを受け取れない（打ち間違い・存在しないドメイン）場合は、通知・送信せずに入力を見直してもらう
  if (!(await hasMailDomain(email))) {
    return NextResponse.json({ error: "email_undeliverable" }, { status: 422 });
  }

  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const rawUtm = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const utmText = UTM_KEYS.map((key) => {
    const v = text(rawUtm[key], 100);
    return v ? `${key}=${v}` : "";
  })
    .filter(Boolean)
    .join(" / ");

  // Production 以外（Preview・ローカル）からの送信は、本番の申込と区別できるようにする
  const envLabel = process.env.VERCEL_ENV === "production" ? "" : "【確認用の送信】";

  const blocks: object[] = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: `${envLabel}検証LPから無料相談のお申し込みが届きました`,
        emoji: true,
      },
    },
    {
      type: "section",
      fields: [
        { type: "mrkdwn", text: `*LP*\n${LP_ID}（${LP_PATH}）` },
        { type: "mrkdwn", text: `*お名前*\n${slackSafe(name)}` },
        { type: "mrkdwn", text: `*メールアドレス*\n${slackSafe(email)}` },
        { type: "mrkdwn", text: `*会社名・屋号*\n${slackSafe(company)}` },
        { type: "mrkdwn", text: `*業種*\n${industry}` },
        { type: "mrkdwn", text: `*${SIZE_FIELD.label}*\n${employees}` },
        // AIオプションへの関心は、比較のため「あり／なし」の両方を出す
        { type: "mrkdwn", text: `*${AI_INTEREST_LABEL}*\n${aiInterest ? "あり" : "なし"}` },
        { type: "mrkdwn", text: `*${CONTACT_METHOD_LABEL}*\n${contactMethod || "（記載なし）"}` },
      ],
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*今の管理方法*\n${methods.join(" / ")}` },
    },
    ...slackTextSections(CONCERN_LABEL, concern || "（記載なし）"),
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*${PREFERRED_DATE_LABEL}*\n${preferredDate ? slackSafe(preferredDate) : "（記載なし）"}`,
      },
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*流入（utm）*\n${utmText ? slackSafe(utmText) : "（なし）"}` },
    },
  ];

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ blocks }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Slack notification failed" }, { status: 500 });
  }

  // 申込者への自動返信メール。失敗しても申込は成立しているため 500 にはしない
  try {
    await sendAutoReply({ name, email, company, industry, employees, methods, concern, contactMethod, preferredDate, aiInterest });
  } catch (e) {
    console.error("[resend] lp:deadline auto-reply threw:", e);
  }

  return NextResponse.json({ ok: true });
}
