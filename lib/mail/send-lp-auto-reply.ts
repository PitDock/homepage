const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type LpAutoReplyInput = {
  name: string;
  email: string;
  company: string;
  /** 申込のあったLPの見出し（メール本文に「どのご相談か」を残すため） */
  lpTitle: string;
  industry: string;
  employees: string;
  /** 規模の項目のラベル（既定は「従業員数（目安）」。shift / deadline / billing はLPごとの人数・件数の項目） */
  employeesLabel?: string;
  methods: string[];
  concern?: string;
  /** 任意の「希望の連絡方法」。選ばれているときだけ入力内容に1行足す */
  contactMethod?: string;
  preferredDate?: string;
  /** 任意のチェック「AIオプションにも関心がある」。true のときだけ入力内容に1行足す */
  aiInterest?: boolean;
};

/**
 * 検証用LP（app/service/products/_lp）の無料相談の申込者へ、自動返信メールを送る。
 * 方針は lib/mail/send-auto-reply.ts と同じ（送信専用・失敗しても例外を投げない・環境変数が無ければ何もしない）。
 */
export async function sendLpAutoReply(input: LpAutoReplyInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;

  if (!apiKey || !from) return;

  const lines = [
    `${input.name} 様`,
    "",
    "この度は、PitDock株式会社の無料相談（30分）にお申し込みいただきありがとうございます。",
    "以下の内容で承りました。",
    "",
    "担当者より、翌営業日（土日祝を除く）中にご連絡し、日程を確定させていただきます。",
    "当日までにご準備いただくものはありません。",
    "",
    "────────────────────────────",
    `ご相談の内容: ${input.lpTitle}`,
    `お名前: ${input.name}`,
    `メールアドレス: ${input.email}`,
    `会社名・屋号: ${input.company}`,
    `業種: ${input.industry}`,
    `${input.employeesLabel ?? "従業員数（目安）"}: ${input.employees}`,
    `今の管理方法: ${input.methods.join(" / ")}`,
    ...(input.aiInterest ? ["AIオプションへの関心: あり"] : []),
    ...(input.contactMethod ? [`希望の連絡方法: ${input.contactMethod}`] : []),
    ...(input.concern ? ["", "一番困っていること:", input.concern] : []),
    ...(input.preferredDate ? ["", "希望の日時（第3希望まで）:", input.preferredDate] : []),
    "────────────────────────────",
    "",
    "※このメールは送信専用のアドレスから配信しているため、ご返信いただけません。",
    "　ご予定の変更やご質問は、担当者からお送りするご連絡メールにご返信ください。",
    "",
    "お話しできるのを楽しみにしております。",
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
      subject: "【PitDock株式会社】無料相談のお申し込みを受け付けました",
      text: lines.join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[resend] lp auto-reply failed:", res.status, await res.text());
  }
}
