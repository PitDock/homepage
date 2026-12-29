/** Slack の section ブロックの text は3000字まで。見出し行の分の余裕を持たせる */
const SECTION_BODY_MAX = 2800;

/** Slack の mrkdwn で崩れる／メンションになる文字を無効化する */
export function slackSafe(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * 長い自由入力を section ブロックにする。
 * エスケープで文字数が増えて上限を超えると通知ごと失敗するため、エスケープ後の長さで区切って複数のブロックに分ける。
 */
export function slackTextSections(label: string, value: string): object[] {
  const chunks: string[] = [];
  let current = "";
  for (const ch of value) {
    const safe = slackSafe(ch);
    if (current.length + safe.length > SECTION_BODY_MAX) {
      chunks.push(current);
      current = "";
    }
    current += safe;
  }
  chunks.push(current);
  return chunks.map((chunk, i) => ({
    type: "section",
    text: { type: "mrkdwn", text: i === 0 ? `*${label}*\n${chunk}` : chunk },
  }));
}
