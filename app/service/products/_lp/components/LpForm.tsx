"use client";

import { useEffect, useRef, useState } from "react";
import { AgentNotice, HoneypotField, useFormGuard } from "../../../../components/FormGuard";
import { getStoredUtm, sendValidationLpEvent } from "../../../../../lib/ab/lp-event";
import { INQUIRY_URL } from "../../../../components/site/links";
import type { LpId } from "../config";
import {
  AI_INTEREST_LABEL,
  CONTACT_METHOD_LABEL,
  CONTACT_METHOD_OPTIONS,
  CTA_LABEL,
  DEFAULT_SIZE_FIELD,
  METHOD_OPTIONS,
  PREFERRED_DATE_LABEL,
} from "../data/common";
import type { LpSizeField } from "../data/types";
import lp from "./lp.module.css";
import f from "./parts.module.css";

/* インラインSVG（/contact と同じ。外部ライブラリは使わない） */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

function IconCheck({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className} strokeWidth={2.4}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconAlert({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="7.5" x2="12" y2="13" />
      <line x1="12" y1="16.5" x2="12" y2="16.5" />
    </svg>
  );
}

function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg {...svgProps} className={className}>
      <polyline points="6 9.5 12 15.5 18 9.5" />
    </svg>
  );
}

type FormState = {
  name: string;
  company: string;
  email: string;
  industry: string;
  employees: string;
  methods: string[];
  concern: string;
  /** 任意の「希望の連絡方法」（1つ選ぶ。未選択は空文字） */
  contactMethod: string;
  preferredDate: string;
  /** 任意のチェック「AIオプションにも関心がある」（aiInterest のLPだけ表示） */
  aiInterest: boolean;
  privacy: boolean;
};

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  industry: "",
  employees: "",
  methods: [],
  concern: "",
  contactMethod: "",
  preferredDate: "",
  aiInterest: false,
  privacy: false,
};

type ErrorKey = "name" | "company" | "email" | "industry" | "employees" | "methods" | "privacy";
type FormErrors = Partial<Record<ErrorKey, string>>;

/** 送信時にフォーカスを移す優先順位 */
const ERROR_FOCUS_ORDER: ErrorKey[] = ["name", "company", "email", "industry", "employees", "methods", "privacy"];

const EMAIL_UNDELIVERABLE_MESSAGE =
  "このメールアドレスにはメールをお送りできませんでした。お手数ですが、入力内容をご確認ください。";

const SUCCESS_STEPS = [
  "メールで日程のご相談をお送りします",
  "ご希望の方法で、30分お話しします",
  "当日の準備は不要です",
];

function validateField(field: ErrorKey, state: FormState, sizeField: LpSizeField): string | undefined {
  switch (field) {
    case "name":
      return state.name.trim() ? undefined : "お名前を入力してください。";
    case "company":
      return state.company.trim() ? undefined : "会社名または屋号を入力してください。";
    case "email":
      if (!state.email.trim()) return "メールアドレスを入力してください。";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email) ? undefined : "メールアドレスの形式をご確認ください。";
    case "industry":
      return state.industry ? undefined : "業種を選んでください。";
    case "employees":
      return state.employees ? undefined : sizeField.error;
    case "methods":
      return state.methods.length > 0 ? undefined : "今の管理方法を1つ以上選んでください。";
    case "privacy":
      return state.privacy ? undefined : "同意いただける場合は、チェックを入れてください。";
  }
}

function validateAll(state: FormState, sizeField: LpSizeField): FormErrors {
  const next: FormErrors = {};
  for (const field of ERROR_FOCUS_ORDER) {
    const message = validateField(field, state, sizeField);
    if (message) next[field] = message;
  }
  return next;
}

type Props = {
  lp: LpId;
  industries: readonly string[];
  /** 規模の項目（既定は従業員数（目安）） */
  sizeField?: LpSizeField;
  /** 任意のチェック「AIオプションにも関心がある」を出すか（AIオプションを載せているLPだけ） */
  aiInterest?: boolean;
  /** その補足文の差し替え（未指定なら共通の文） */
  aiInterestHelp?: string;
};

const DEFAULT_AI_INTEREST_HELP = "料金表には含まれないご相談のオプションです。相談時に、ご関心の内容をうかがいます。";

/**
 * 相談フォームと、モバイル追従CTA。
 * 追従CTAは、ファーストビュー直下のセンチネル（#lp-hero-end）を過ぎてから、フォーム（#form）が見えるまで表示する。
 */
export default function LpForm({
  lp: lpId,
  industries,
  sizeField = DEFAULT_SIZE_FIELD,
  aiInterest = false,
  aiInterestHelp = DEFAULT_AI_INTEREST_HELP,
}: Props) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const { honeypotRef, getGuard } = useFormGuard();

  const successRef = useRef<HTMLDivElement | null>(null);
  const fieldRefs = useRef<Partial<Record<ErrorKey, HTMLElement | null>>>({});

  const [passedHero, setPassedHero] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("lp-hero-end");
    if (!sentinel) return;
    // センチネルが画面の「上」に出たときだけ、ファーストビューを過ぎたとみなす（初期表示で下にあるときは過ぎていない）
    const observer = new IntersectionObserver(
      ([entry]) => setPassedHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const formEl = document.getElementById("form");
    if (!formEl) return;
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), {
      threshold: 0,
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(formEl);
    return () => observer.disconnect();
  }, [status]);

  /** 一度エラーになった項目だけ、以後の入力で即時に再検証する */
  const revalidate = (field: ErrorKey, state: FormState) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const message = validateField(field, state, sizeField);
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleText = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as "name" | "company" | "email" | "concern" | "preferredDate";
    const next = { ...form, [field]: e.target.value };
    setForm(next);
    if (field === "name" || field === "company" || field === "email") revalidate(field, next);
  };

  const handleSingle = (field: "industry" | "employees", value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    revalidate(field, next);
  };

  const handleMethod = (value: string) => {
    const next = {
      ...form,
      methods: form.methods.includes(value) ? form.methods.filter((v) => v !== value) : [...form.methods, value],
    };
    setForm(next);
    revalidate("methods", next);
  };

  const handlePrivacy = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...form, privacy: e.target.checked };
    setForm(next);
    revalidate("privacy", next);
  };

  const focusField = (field: ErrorKey) => {
    const target = fieldRefs.current[field];
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    const nextErrors = validateAll(form, sizeField);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = ERROR_FOCUS_ORDER.find((field) => nextErrors[field]);
      if (first) focusField(first);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/lp-consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lp: lpId,
          name: form.name,
          company: form.company,
          email: form.email,
          industry: form.industry,
          employees: form.employees,
          methods: form.methods,
          concern: form.concern,
          contactMethod: form.contactMethod,
          preferredDate: form.preferredDate,
          aiInterest: aiInterest && form.aiInterest,
          privacy: form.privacy,
          utm: getStoredUtm(),
          guard: getGuard(),
        }),
      });
      if (res.status === 422) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        if (data?.error === "email_undeliverable") {
          setErrors({ email: EMAIL_UNDELIVERABLE_MESSAGE });
          setStatus("idle");
          focusField("email");
          return;
        }
      }
      if (!res.ok) throw new Error("request failed");
      setSubmitted(form);
      setStatus("success");
      sendValidationLpEvent({ lp: lpId, type: "submit" });
    } catch {
      setStatus("error");
    }
  };

  /* 完了ブロックへプログラム的にフォーカスを移す */
  useEffect(() => {
    if (status !== "success") return;
    const el = successRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [status]);

  const stickyVisible = passedHero && !formInView && status !== "success";

  const errorText = (key: ErrorKey) =>
    errors[key] ? (
      <p className={lp.errorMsg} id={`lp-${key}-error`} role="alert">
        <IconAlert className={lp.errorMsgIcon} />
        {errors[key]}
      </p>
    ) : null;

  return (
    <>
      {status === "success" && submitted ? (
        <div className={lp.successBox} ref={successRef} tabIndex={-1} role="status" aria-live="polite">
          <div className={lp.successIcon}>
            <IconCheck />
          </div>
          <h2 className={lp.successH2}>お申し込みありがとうございます。</h2>
          <p className={lp.successText}>
            翌営業日（土日祝を除く）までに、ご入力いただいたメールアドレス宛にご連絡し、日程を確定させていただきます。
          </p>
          <ol className={lp.successSteps}>
            {SUCCESS_STEPS.map((step) => (
              <li key={step} className={lp.successStepItem}>
                {step}
              </li>
            ))}
          </ol>
          <p className={lp.successClosing}>お話しできるのを楽しみにしています。</p>
          <div className={lp.successActions}>
            <a href="/" className={lp.btn} data-lp-part="btn">
              PitDockのトップページを見る
            </a>
          </div>
          <details className={lp.submittedDetails}>
            <summary className={lp.submittedSummary}>
              入力内容の確認
              <IconChevronDown className={lp.errorMsgIcon} />
            </summary>
            <div className={lp.submittedTable}>
              {(
                [
                  ["お名前", submitted.name],
                  ["会社名・屋号", submitted.company],
                  ["メールアドレス", submitted.email],
                  ["業種", submitted.industry],
                  [sizeField.label, submitted.employees],
                  ["今の管理方法", submitted.methods.join("、")],
                  ["一番困っていること", submitted.concern.trim()],
                  // チェックありのときだけ1行出す（なしのときは行を出さない）
                  [AI_INTEREST_LABEL, aiInterest && submitted.aiInterest ? "あり" : ""],
                  [CONTACT_METHOD_LABEL, submitted.contactMethod],
                  [PREFERRED_DATE_LABEL, submitted.preferredDate.trim()],
                ] as const
              )
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className={lp.submittedRow}>
                    <p className={lp.submittedLabel}>{label}</p>
                    <p className={lp.submittedValue}>{value}</p>
                  </div>
                ))}
            </div>
          </details>
        </div>
      ) : (
        <form className={lp.form} onSubmit={handleSubmit} noValidate>
          <AgentNotice />
          <HoneypotField inputRef={honeypotRef} />
          <div className={lp.formGrid}>
            <div className={lp.fieldWrap}>
              <label className={lp.label} htmlFor="lp-name">
                お名前 <span className={lp.required}>必須</span>
              </label>
              <input
                id="lp-name"
                name="name"
                type="text"
                autoComplete="name"
                className={`${lp.input} ${errors.name ? lp.inputError : ""}`}
                placeholder="山田 太郎"
                value={form.name}
                onChange={handleText}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "lp-name-error" : undefined}
                ref={(el) => {
                  fieldRefs.current.name = el;
                }}
              />
              {errorText("name")}
            </div>

            <div className={lp.fieldWrap}>
              <label className={lp.label} htmlFor="lp-company">
                会社名・屋号 <span className={lp.required}>必須</span>
              </label>
              <input
                id="lp-company"
                name="company"
                type="text"
                autoComplete="organization"
                className={`${lp.input} ${errors.company ? lp.inputError : ""}`}
                placeholder="株式会社〇〇"
                value={form.company}
                onChange={handleText}
                aria-invalid={!!errors.company}
                aria-describedby={errors.company ? "lp-company-error" : undefined}
                ref={(el) => {
                  fieldRefs.current.company = el;
                }}
              />
              {errorText("company")}
            </div>

            <div className={`${lp.fieldWrap} ${lp.fullWidth}`}>
              <label className={lp.label} htmlFor="lp-email">
                メールアドレス <span className={lp.required}>必須</span>
              </label>
              <input
                id="lp-email"
                name="email"
                type="email"
                autoComplete="email"
                className={`${lp.input} ${errors.email ? lp.inputError : ""}`}
                placeholder="taro.yamada@example.com"
                value={form.email}
                onChange={handleText}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "lp-email-help lp-email-error" : "lp-email-help"}
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
              />
              <p className={lp.helpText} id="lp-email-help">
                ご返信はこちらのアドレスにお送りします。迷惑メール設定をされている場合は、@pit-dock.com を許可してください。
              </p>
              {errorText("email")}
            </div>

            {/* 業種（ラジオ） */}
            <fieldset className={lp.chipFieldset} aria-describedby={errors.industry ? "lp-industry-error" : undefined}>
              <legend className={lp.chipLegend}>
                業種 <span className={lp.required}>必須</span>
              </legend>
              <div className={lp.chipGroup} data-invalid={errors.industry ? "true" : undefined}>
                {industries.map((value, index) => {
                  const checked = form.industry === value;
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="radio"
                        name="industry"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => handleSingle("industry", value)}
                        ref={
                          index === 0
                            ? (el) => {
                                fieldRefs.current.industry = el;
                              }
                            : undefined
                        }
                      />
                      <span className={lp.chipRadioMark} aria-hidden="true" />
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
              {errorText("industry")}
            </fieldset>

            {/* 規模（ラジオ）。既定は従業員数、billing は生徒・契約件数 */}
            <fieldset
              className={lp.chipFieldset}
              aria-describedby={
                [sizeField.help ? "lp-employees-help" : "", errors.employees ? "lp-employees-error" : ""]
                  .filter(Boolean)
                  .join(" ") || undefined
              }
            >
              <legend className={lp.chipLegend}>
                {sizeField.label} <span className={lp.required}>必須</span>
              </legend>
              {sizeField.help && (
                <p className={lp.helpText} id="lp-employees-help" data-lp-part="size-help">
                  {sizeField.help}
                </p>
              )}
              <div className={lp.chipGroup} data-invalid={errors.employees ? "true" : undefined}>
                {sizeField.options.map((value, index) => {
                  const checked = form.employees === value;
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="radio"
                        name="employees"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => handleSingle("employees", value)}
                        ref={
                          index === 0
                            ? (el) => {
                                fieldRefs.current.employees = el;
                              }
                            : undefined
                        }
                      />
                      <span className={lp.chipRadioMark} aria-hidden="true" />
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
              {errorText("employees")}
            </fieldset>

            {/* 今の管理方法（チェック） */}
            <fieldset className={lp.chipFieldset} aria-describedby={errors.methods ? "lp-methods-error" : undefined}>
              <legend className={lp.chipLegend}>
                今の管理方法（あてはまるものすべて） <span className={lp.required}>必須</span>
              </legend>
              <div className={lp.chipGroup} data-invalid={errors.methods ? "true" : undefined}>
                {METHOD_OPTIONS.map((value, index) => {
                  const checked = form.methods.includes(value);
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="checkbox"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => handleMethod(value)}
                        ref={
                          index === 0
                            ? (el) => {
                                fieldRefs.current.methods = el;
                              }
                            : undefined
                        }
                      />
                      <span className={lp.chipCheck} aria-hidden="true">
                        <IconCheck />
                      </span>
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
              {errorText("methods")}
            </fieldset>

            <hr className={lp.formDivider} />
            <p className={lp.formDividerLabel}>ここから下は任意です</p>

            <div className={`${lp.fieldWrap} ${lp.fullWidth}`}>
              <label className={lp.label} htmlFor="lp-concern">
                一番困っていること <span className={lp.optional}>任意</span>
              </label>
              <textarea
                id="lp-concern"
                name="concern"
                className={`${lp.textarea} ${lp.textareaLg}`}
                rows={5}
                maxLength={2000}
                value={form.concern}
                onChange={handleText}
                aria-describedby="lp-concern-help"
              />
              <p className={lp.helpText} id="lp-concern-help">
                分かる範囲で構いません。
              </p>
            </div>

            {aiInterest && (
              <div className={`${lp.fieldWrap} ${lp.fullWidth}`} data-lp-part="ai-interest">
                <label className={f.aiCheck} data-on={form.aiInterest ? "true" : undefined}>
                  <input
                    type="checkbox"
                    name="aiInterest"
                    checked={form.aiInterest}
                    onChange={(e) => setForm({ ...form, aiInterest: e.target.checked })}
                    aria-describedby="lp-aiInterest-help"
                  />
                  <span data-lp-part="ai-interest-label">
                    AIオプションにも関心がある <span className={lp.optional}>任意</span>
                  </span>
                </label>
                <p className={`${lp.helpText} ${f.aiCheckHelp}`} id="lp-aiInterest-help">
                  {aiInterestHelp}
                </p>
              </div>
            )}

            {/* 希望の連絡方法（ラジオ・任意）。選び直しで外せるよう、もう一度押すと未選択に戻す */}
            <fieldset className={lp.chipFieldset} aria-describedby="lp-contactMethod-help" data-lp-part="contact-method">
              <legend className={lp.chipLegend}>
                {CONTACT_METHOD_LABEL} <span className={lp.optional}>任意</span>
              </legend>
              <p className={lp.helpText} id="lp-contactMethod-help">
                日程のご相談は、まずメールでお送りします。電話をご希望の場合は、そのメールで番号をうかがいます。
              </p>
              <div className={lp.chipGroup}>
                {CONTACT_METHOD_OPTIONS.map((value) => {
                  const checked = form.contactMethod === value;
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="radio"
                        name="contactMethod"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => setForm({ ...form, contactMethod: value })}
                        onClick={() => {
                          if (checked) setForm({ ...form, contactMethod: "" });
                        }}
                      />
                      <span className={lp.chipRadioMark} aria-hidden="true" />
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className={`${lp.fieldWrap} ${lp.fullWidth}`}>
              <label className={lp.label} htmlFor="lp-preferredDate">
                {PREFERRED_DATE_LABEL} <span className={lp.optional}>任意</span>
              </label>
              <textarea
                id="lp-preferredDate"
                name="preferredDate"
                className={`${lp.textarea} ${lp.textareaSm}`}
                rows={3}
                maxLength={500}
                value={form.preferredDate}
                onChange={handleText}
                aria-describedby="lp-preferredDate-help"
              />
              <p className={lp.helpText} id="lp-preferredDate-help">
                例：平日の午前、◯日の15時以降。空欄の場合は、こちらから候補日をご提案します。
              </p>
            </div>

            <label className={`${lp.privacyCheck} ${errors.privacy ? lp.privacyCheckError : ""}`}>
              <input
                type="checkbox"
                checked={form.privacy}
                onChange={handlePrivacy}
                aria-invalid={!!errors.privacy}
                aria-describedby={errors.privacy ? "lp-privacy-error" : undefined}
                ref={(el) => {
                  fieldRefs.current.privacy = el;
                }}
              />
              <span>
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className={lp.textLink}>
                  プライバシーポリシー
                </a>
                および
                <a href="/personal-info" target="_blank" rel="noopener noreferrer" className={lp.textLink}>
                  個人情報の取り扱いについて
                </a>
                に同意する <span className={lp.required}>必須</span>
              </span>
            </label>
            {errors.privacy && <div className={lp.privacyErrorRow}>{errorText("privacy")}</div>}

            {status === "error" && (
              <p className={lp.submitError} role="alert">
                送信に失敗しました。しばらくしてから再度お試しください。
              </p>
            )}

            <div className={lp.submitRow}>
              <button type="submit" className={`${lp.btn} ${lp.submitBtn}`} data-lp-part="btn" disabled={status === "loading"} aria-busy={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <span className={lp.submitSpinner} aria-hidden="true" />
                    送信中…
                  </>
                ) : (
                  "無料相談を申し込む（30分）"
                )}
              </button>
              <div>
                <p className={lp.submitNote}>
                  送信した時点で日程が確定することはありません。翌営業日までに、日程のご相談メールをお送りします。
                  <br />
                  ご相談は無料です。このフォームから費用が発生することはありません。
                </p>
                <p className={lp.submitNoteMuted}>
                  ※本フォームは、無料相談のお申し込み専用です。
                  <br />
                  営業・協業のご提案は、
                  <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer" className={lp.submitNoteLink}>
                    お問い合わせフォーム
                  </a>
                  よりご連絡ください。
                </p>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* モバイル限定のスクロール追従CTA */}
      <nav
        aria-label="フォームへのショートカット"
        className={`${lp.stickyCta} ${stickyVisible ? lp.stickyCtaVisible : ""}`}
        data-lp-part="sticky"
        aria-hidden={!stickyVisible}
      >
        <a
          href="#form"
          className={`${lp.btn} ${lp.stickyCtaBtn}`}
          data-lp-part="btn"
          data-lp-cta="sticky"
          tabIndex={stickyVisible ? undefined : -1}
        >
          {CTA_LABEL}
        </a>
        <p className={lp.stickyCtaNote}>その場で契約を迫ることはありません。</p>
      </nav>
    </>
  );
}
