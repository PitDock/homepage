import type { LpAiOption } from "./types";

/** AIオプション（ご相談）の、deadline / billing で共通の文言。候補と線引きはLPごと（shift は独自の文言） */
export const AI_OPTION_COMMON = {
  heading: "AIオプション（ご相談）",
  tag: "将来の対応を含むご相談",
  lead: "現在ご用意している機能ではありませんが、ご要望に応じて、次のようなAIオプションを検討できます。",
  price: "料金表には含まれません（内容と費用はご相談の上で）。",
  closing: "ご関心があれば、相談時にお知らせください。",
} as const satisfies Omit<LpAiOption, "items" | "itemNote" | "boundary">;

/** ご契約の条件の「AIオプションは料金表に含まれない」行（deadline） */
export const AI_OPTION_CONDITION = "AIオプション（ご相談）は、この料金表には含まれません。";
