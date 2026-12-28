"use client";

import { useEffect, useRef, useState } from "react";
import { AgentNotice, HoneypotField, useFormGuard } from "../../../../components/FormGuard";
import { getStoredUtm, sendValidationLpEvent } from "../../../../../lib/ab/lp-event";
import { LP_ID } from "../_data/config";
import { CTA_LABEL } from "../_data/content";
import {
  INDUSTRIES,
  MESSAGE_LABEL,
  METHOD_OPTIONS,
  SHIFT_TOOL_OPTION,
  TOOL_NAME_LABEL,
  TOOL_NAME_MAX,
} from "../_data/form";
import lp from "./lp.module.css";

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
  methods: string[];
  /** 「シフト作成ツール」を選んだときのツール名（任意） */
  toolName: string;
  message: string;
  privacy: boolean;
};

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  industry: "",
  methods: [],
  toolName: "",
  message: "",
  privacy: false,
};

type ErrorKey = "name" | "company" | "email" | "message" | "privacy";
type FormErrors = Partial<Record<ErrorKey, string>>;

/** 送信時にフォーカスを移す優先順位 */
const ERROR_FOCUS_ORDER: ErrorKey[] = ["name", "company", "email", "message", "privacy"];

const EMAIL_UNDELIVERABLE_MESSAGE =
  "このメールアドレスにはメールをお送りできませんでした。お手数ですが、入力内容をご確認ください。";

function validateField(field: ErrorKey, state: FormState): string | undefined {
  switch (field) {
    case "name":
      return state.name.trim() ? undefined : "お名前を入力してください。";
    case "company":
      return state.company.trim() ? undefined : "会社名を入力してください。";
    case "email":
      if (!state.email.trim()) return "メールアドレスを入力してください。";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email) ? undefined : "メールアドレスの形式をご確認ください。";
    case "message":
      return state.message.trim() ? undefined : "お問い合わせ内容を入力してください。";
    case "privacy":
      return state.privacy ? undefined : "同意いただける場合は、チェックを入れてください。";
  }
}

function validateAll(state: FormState): FormErrors {
  const next: FormErrors = {};
  for (const field of ERROR_FOCUS_ORDER) {
    const message = validateField(field, state);
    if (message) next[field] = message;
  }
  return next;
}

/**
 * お問い合わせフォームと、モバイル追従CTA。
 * 追従CTAは、ファーストビュー直下のセンチネル（#lp-hero-end）を過ぎてから、フォーム（#form）が見えるまで表示する。
 */
export default function LpForm() {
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
      const message = validateField(field, state);
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleText = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as "name" | "company" | "email" | "message" | "toolName";
    const next = { ...form, [field]: e.target.value };
    setForm(next);
    if (field !== "toolName") revalidate(field, next);
  };

  const handleMethod = (value: string) => {
    setForm({
      ...form,
      methods: form.methods.includes(value) ? form.methods.filter((v) => v !== value) : [...form.methods, value],
    });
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
    const nextErrors = validateAll(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = ERROR_FOCUS_ORDER.find((field) => nextErrors[field]);
      if (first) focusField(first);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/lp-consult/kumeru", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          industry: form.industry,
          methods: form.methods,
          toolName: toolNameOf(form),
          message: form.message,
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
      sendValidationLpEvent({ lp: LP_ID, type: "submit" });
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

  /** 入力欄が出ているときだけ、ツール名を送信・表示に使う（選択を外したあとの入力は使わない） */
  const toolNameOf = (state: FormState) =>
    state.methods.includes(SHIFT_TOOL_OPTION) ? state.toolName.trim() : "";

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
          <h2 className={lp.successH2}>お問い合わせありがとうございます。</h2>
          <p className={lp.successText}>
            翌営業日（土日祝を除く）までに、ご入力いただいたメールアドレス宛にご返信します。
          </p>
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
                  ["会社名", submitted.company],
                  ["メールアドレス", submitted.email],
                  ["業種", submitted.industry],
                  ["今の管理方法", submitted.methods.join("、")],
                  [TOOL_NAME_LABEL, toolNameOf(submitted)],
                  [MESSAGE_LABEL, submitted.message.trim()],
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
                会社名 <span className={lp.required}>必須</span>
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
                ご返信はこちらのアドレスにお送りします。
              </p>
              {errorText("email")}
            </div>

            <div className={`${lp.fieldWrap} ${lp.fullWidth}`}>
              <label className={lp.label} htmlFor="lp-message">
                {MESSAGE_LABEL} <span className={lp.required}>必須</span>
              </label>
              <textarea
                id="lp-message"
                name="message"
                className={`${lp.textarea} ${lp.textareaLg} ${errors.message ? lp.inputError : ""}`}
                rows={5}
                maxLength={2000}
                value={form.message}
                onChange={handleText}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "lp-message-error" : undefined}
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
              />
              {errorText("message")}
            </div>

            <hr className={lp.formDivider} />

            {/* 業種（ラジオ・任意）。もう一度押すと未選択に戻す */}
            <fieldset className={lp.chipFieldset}>
              <legend className={lp.chipLegend}>
                業種 <span className={lp.optional}>任意</span>
              </legend>
              <div className={lp.chipGroup}>
                {INDUSTRIES.map((value) => {
                  const checked = form.industry === value;
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="radio"
                        name="industry"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => setForm({ ...form, industry: value })}
                        onClick={() => {
                          if (checked) setForm({ ...form, industry: "" });
                        }}
                      />
                      <span className={lp.chipRadioMark} aria-hidden="true" />
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 今の管理方法（チェック） */}
            <fieldset className={lp.chipFieldset}>
              <legend className={lp.chipLegend}>
                今の管理方法（あてはまるものすべて） <span className={lp.optional}>任意</span>
              </legend>
              <div className={lp.chipGroup}>
                {METHOD_OPTIONS.map((value) => {
                  const checked = form.methods.includes(value);
                  return (
                    <label key={value} className={lp.chip} data-checked={checked ? "true" : "false"}>
                      <input
                        type="checkbox"
                        className={lp.chipInput}
                        value={value}
                        checked={checked}
                        onChange={() => handleMethod(value)}
                      />
                      <span className={lp.chipCheck} aria-hidden="true">
                        <IconCheck />
                      </span>
                      <span>{value}</span>
                    </label>
                  );
                })}
              </div>
              {form.methods.includes(SHIFT_TOOL_OPTION) && (
                <div className={lp.fieldWrap}>
                  <label className={lp.label} htmlFor="lp-toolName">
                    {TOOL_NAME_LABEL} <span className={lp.optional}>任意</span>
                  </label>
                  <input
                    id="lp-toolName"
                    name="toolName"
                    type="text"
                    autoComplete="off"
                    className={lp.input}
                    maxLength={TOOL_NAME_MAX}
                    value={form.toolName}
                    onChange={handleText}
                  />
                </div>
              )}
            </fieldset>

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
                  "この内容で問い合わせる"
                )}
              </button>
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
      </nav>
    </>
  );
}
