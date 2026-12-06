import { checkBotId } from "botid/server";
import { NextRequest, NextResponse } from "next/server";
import { hasMailDomain } from "../../../lib/mail/check-email-domain";
import { sendLpAutoReply } from "../../../lib/mail/send-lp-auto-reply";
import { isLikelyBot } from "../../../lib/spam/form-guard";
import { getLpAccess } from "../../service/products/_lp/access";
import { isLpId, lpPath } from "../../service/products/_lp/config";
import {
  AI_INTEREST_LABEL,
  CONTACT_METHOD_LABEL,
  CONTACT_METHOD_OPTIONS,
  LP_CONTENT,
  METHOD_OPTIONS,
  PREFERRED_DATE_LABEL,
  sizeFieldFor,
} from "../../service/products/_lp/data/common";

/**
 * 検証用LP（app/service/products/_lp）の無料相談フォーム用API。
 * 一般の無料相談（/api/contact）とは、営業連絡を混ぜないため別経路にしている。
 * Slack通知・自動返信・bot対策・メールドメイン確認は、/api/contact と同じ部品を使う。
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

/** Slack の mrkdwn で崩れる／メンションになる文字を無効化する */
function slackSafe(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // bot対策（ハニーポット・送信時間）。不合格なら Slack 通知・メール送信を行わずエラーにする
  if (isLikelyBot(body.guard)) {
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }

  if (!isLpId(body.lp)) {
    return NextResponse.json({ error: "Invalid lp" }, { status: 400 });
  }
  const lp = body.lp;
  const content = LP_CONTENT[lp];
  // 規模の項目（shift / deadline / billing はLPごとの人数・件数）。許可値・通知・自動返信のラベルをLPに合わせる
  const sizeField = sizeFieldFor(content);

  const name = text(body.name, 100);
  const company = text(body.company, 100);
  const email = text(body.email, 200);
  const industry = pickAllowed([body.industry], content.industries)[0] ?? "";
  const employees = pickAllowed([body.employees], sizeField.options)[0] ?? "";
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
  const showAiInterest = content.aiOption !== undefined;
  const aiInterest = showAiInterest && body.aiInterest === true;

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
        { type: "mrkdwn", text: `*LP*\n${lp}（${lpPath(lp)}）` },
        { type: "mrkdwn", text: `*お名前*\n${slackSafe(name)}` },
        { type: "mrkdwn", text: `*メールアドレス*\n${slackSafe(email)}` },
        { type: "mrkdwn", text: `*会社名・屋号*\n${slackSafe(company)}` },
        { type: "mrkdwn", text: `*業種*\n${industry}` },
        { type: "mrkdwn", text: `*${sizeField.label}*\n${employees}` },
        // AIオプションを載せているLPでは、比較のため「あり／なし」の両方を出す
        ...(showAiInterest ? [{ type: "mrkdwn", text: `*${AI_INTEREST_LABEL}*\n${aiInterest ? "あり" : "なし"}` }] : []),
        { type: "mrkdwn", text: `*${CONTACT_METHOD_LABEL}*\n${contactMethod || "（記載なし）"}` },
      ],
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*今の管理方法*\n${methods.join(" / ")}` },
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*一番困っていること*\n${concern ? slackSafe(concern) : "（記載なし）"}` },
    },
    {
      type: "section",
      text: { type: "mrkdwn", text: `*${PREFERRED_DATE_LABEL}*\n${preferredDate ? slackSafe(preferredDate) : "（記載なし）"}` },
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
    await sendLpAutoReply({
      name,
      email,
      company,
      lpTitle: content.hero.titleChunks.join(""),
      industry,
      employees,
      employeesLabel: sizeField.label,
      methods,
      concern,
      contactMethod,
      preferredDate,
      aiInterest,
    });
  } catch (e) {
    console.error("[resend] lp auto-reply threw:", e);
  }

  return NextResponse.json({ ok: true });
}
