import { MESSAGE_LABEL, ONLINE_NOTE, TOOL_NAME_LABEL } from "../_data/form";
import { LP_PATH } from "../_data/config";
import { PRODUCTION_URL } from "../../../../../lib/seo/site";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type AutoReplyInput = {
  name: string;
  email: string;
  company: string;
  /** 任意。空なら行を出さない */
  industry: string;
  /** 任意。空なら行を出さない */
  methods: string[];
  /** 「シフト作成ツール」を選んだときのツール名（任意）。空なら行を出さない */
  toolName: string;
  message: string;
};

/**
 * KumeruのLPのお問い合わせをした方へ、自動返信メールを送る。
 * 方針は lib/mail/send-auto-reply.ts と同じ（送信専用・失敗しても例外を投げない・環境変数が無ければ何もしない）。
 */
export async function sendAutoReply(input: AutoReplyInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;

  if (!apiKey || !from) return;

  const lines = [
    `${input.name} 様`,
    "",
    `この度は、Kumeruにお問い合わせいただきありがとうございます。`,
    "以下の内容で承りました。",
    "",
    "担当者より、翌営業日（土日祝を除く）までにメールでご返信します。",
    ONLINE_NOTE,
    "",
    "────────────────────────────",
    `お名前: ${input.name}`,
    `メールアドレス: ${input.email}`,
    `会社名: ${input.company}`,
    ...(input.industry ? [`業種: ${input.industry}`] : []),
    ...(input.methods.length > 0 ? [`今の管理方法: ${input.methods.join(" / ")}`] : []),
    ...(input.toolName ? [`${TOOL_NAME_LABEL}: ${input.toolName}`] : []),
    "",
    `${MESSAGE_LABEL}:`,
    input.message,
    "────────────────────────────",
    "",
    "※このメールは送信専用のアドレスから配信しているため、ご返信いただけません。",
    "　追加のご質問は、担当者からお送りするご連絡メールにご返信ください。",
    "",
    "お話できるのを楽しみにしております。",
    "",
    "Kumeruのご案内ページ",
    `${PRODUCTION_URL}${LP_PATH}`,
    "",
    "PitDock株式会社",
    "https://www.pit-dock.com",
  ];

  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [input.email],
      subject: `【Kumeru】お問い合わせを受け付けました`,
      text: lines.join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[resend] lp:kumeru auto-reply failed:", res.status, await res.text());
  }
}
