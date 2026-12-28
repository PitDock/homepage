import { AI_INTEREST_LABEL, CONCERN_LABEL, CONTACT_METHOD_LABEL, PREFERRED_DATE_LABEL, SIZE_FIELD } from "../_data/form";
import { content } from "../_data/content";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type AutoReplyInput = {
  name: string;
  email: string;
  company: string;
  industry: string;
  employees: string;
  methods: string[];
  concern: string;
  contactMethod: string;
  preferredDate: string;
  aiInterest: boolean;
};

/**
 * 期限管理のLPの無料相談の申込者へ、自動返信メールを送る。
 * 方針は lib/mail/send-auto-reply.ts と同じ（送信専用・失敗しても例外を投げない・環境変数が無ければ何もしない）。
 */
export async function sendAutoReply(input: AutoReplyInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;

  if (!apiKey || !from) return;

  const lines = [
    `${input.name} 様`,
    "",
    `この度は、PitDock株式会社の無料相談（30分）にお申し込みいただきありがとうございます。`,
    "以下の内容で承りました。",
    "",
    "担当者より、翌営業日（土日祝を除く）中にご連絡し、日程を調整させていただきます。",
    "当日までにご準備いただくものはありません。",
    "",
    "────────────────────────────",
    `ご相談の内容: ${content.hero.titleChunks.join("")}`,
    `お名前: ${input.name}`,
    `メールアドレス: ${input.email}`,
    `会社名・屋号: ${input.company}`,
    `業種: ${input.industry}`,
    `${SIZE_FIELD.label}: ${input.employees}`,
    `今の管理方法: ${input.methods.join(" / ")}`,
    ...(input.aiInterest ? [`${AI_INTEREST_LABEL}: あり`] : []),
    ...(input.contactMethod ? [`${CONTACT_METHOD_LABEL}: ${input.contactMethod}`] : []),
    ...(input.concern ? ["", `${CONCERN_LABEL}:`, input.concern] : []),
    ...(input.preferredDate ? ["", `${PREFERRED_DATE_LABEL}:`, input.preferredDate] : []),
    "────────────────────────────",
    "",
    "※このメールは送信専用のアドレスから配信しているため、ご返信いただけません。",
    "　ご予定の変更やご質問は、担当者からお送りするご連絡メールにご返信ください。",
    "",
    "お話できるのを楽しみにしております。",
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
      subject: `【PitDock株式会社】無料相談のお申し込みを受け付けました`,
      text: lines.join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[resend] lp:deadline auto-reply failed:", res.status, await res.text());
  }
}
