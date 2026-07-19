"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import styles from "./contact.module.css";

const MESSAGE_LIMIT = 1500;
const SUBJECT_LIMIT = 120;
const NAME_LIMIT = 100;
const CONTACT_LIMIT = 160;

const subjectOptions = {
  en: [
    { value: "meet-assist", label: "Meet & Assist enquiry" },
    { value: "departure", label: "Departure service" },
    { value: "arrival", label: "Arrival service" },
    { value: "transit", label: "Transit service" },
    { value: "lounge", label: "VIP lounge and refreshments" },
    { value: "transfer", label: "Chauffeur or airport transfer" },
    { value: "baggage", label: "Baggage assistance" },
    { value: "corporate", label: "Corporate or group travel" },
    { value: "booking", label: "Existing booking" },
    { value: "partnership", label: "Partnership enquiry" },
    { value: "feedback", label: "Complaint or feedback" },
    { value: "other", label: "Other" },
  ],
  ar: [
    { value: "meet-assist", label: "استفسار عن خدمة الاستقبال والمرافقة" },
    { value: "departure", label: "خدمة المغادرة" },
    { value: "arrival", label: "خدمة الوصول" },
    { value: "transit", label: "خدمة العبور بين رحلتين" },
    { value: "lounge", label: "الصالة والضيافة" },
    { value: "transfer", label: "السائق أو التوصيل من المطار وإليه" },
    { value: "baggage", label: "مساعدة الأمتعة" },
    { value: "corporate", label: "سفر الشركات أو المجموعات" },
    { value: "booking", label: "متابعة حجز قائم" },
    { value: "partnership", label: "استفسار عن شراكة" },
    { value: "feedback", label: "شكوى أو ملاحظة" },
    { value: "other", label: "موضوع آخر" },
  ],
} as const;

const formCopy = {
  en: {
    heading: "Flight and passenger details",
    required: "Required fields",
    contactLabel: "Email or phone number",
    contactPlaceholder: "name@example.com or +218…",
    nameLabel: "Full name",
    namePlaceholder: "Your full name",
    subjectLabel: "Subject",
    subjectPlaceholder: "Select an enquiry type",
    customSubjectLabel: "Write your subject",
    customSubjectPlaceholder: "Summarise your enquiry",
    messageLabel: "Message",
    messagePlaceholder:
      "Include the flight number, date, airport, passenger count, preferred meeting point and any assistance needed…",
    submitShortcut: "Press Ctrl or ⌘ + Enter to submit.",
    success:
      "The form is complete, but online sending is not connected to the concierge inbox yet.",
    privacy: "We’ll only use these details to respond to your request.",
    sending: "Preparing request…",
    submit: "Send enquiry",
    errors: {
      contactRequired: "Enter an email address or phone number.",
      contactInvalid: "Enter a valid email address or phone number.",
      name: "Enter your full name.",
      subject: "Choose the reason for your enquiry.",
      customSubject: "Write a short subject for your enquiry.",
      message: "Tell us how we can assist you.",
    },
  },
  ar: {
    heading: "تفاصيل الرحلة والمسافرين",
    required: "حقول مطلوبة",
    contactLabel: "البريد الإلكتروني أو رقم الهاتف",
    contactPlaceholder: "أدخلوا البريد الإلكتروني أو رقم الهاتف",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "اكتبوا الاسم الكامل",
    subjectLabel: "الموضوع",
    subjectPlaceholder: "اختاروا نوع الاستفسار",
    customSubjectLabel: "اكتبوا موضوع الطلب",
    customSubjectPlaceholder: "لخّصوا استفساركم",
    messageLabel: "الرسالة",
    messagePlaceholder:
      "اكتبوا رقم الرحلة والتاريخ والمطار وعدد المسافرين ونقطة اللقاء المفضلة وأي مساعدة مطلوبة…",
    submitShortcut: "اضغطوا Ctrl أو ⌘ مع Enter للإرسال.",
    success: "اكتمل النموذج، لكن الإرسال الإلكتروني غير مربوط بعد بصندوق فريق أهلًا.",
    privacy: "سنستخدم هذه البيانات للرد على طلبكم فقط.",
    sending: "جارٍ تجهيز الطلب…",
    submit: "إرسال الاستفسار",
    errors: {
      contactRequired: "أدخلوا بريدًا إلكترونيًا أو رقم هاتف.",
      contactInvalid: "أدخلوا بريدًا إلكترونيًا أو رقم هاتف صالحًا.",
      name: "أدخلوا الاسم الكامل.",
      subject: "اختاروا سبب الاستفسار.",
      customSubject: "اكتبوا موضوعًا مختصرًا للاستفسار.",
      message: "أخبرونا كيف يمكننا مساعدتكم.",
    },
  },
} as const;

type FormErrors = {
  contact?: string;
  fullName?: string;
  subject?: string;
  customSubject?: string;
  message?: string;
};

type SubmissionState = "idle" | "sending" | "success";

type ContactFormProps = {
  locale?: Locale;
};

function isValidContact(value: string) {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+?[0-9\s().-]+$/;
  const phoneDigits = trimmed.replace(/\D/g, "");

  return (
    emailPattern.test(trimmed) ||
    (phonePattern.test(trimmed) &&
      phoneDigits.length >= 7 &&
      phoneDigits.length <= 15)
  );
}

export function ContactForm({ locale = "en" }: ContactFormProps) {
  const copy = formCopy[locale];
  const options = subjectOptions[locale];
  const [contact, setContact] = useState("");
  const [fullName, setFullName] = useState("");
  const [subject, setSubject] = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>("idle");

  const clearSuccess = () => {
    if (submission === "success") setSubmission("idle");
  };

  const handleMessageChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
    setErrors((current) => ({ ...current, message: undefined }));
    clearSuccess();
  };

  const handleMessageKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!contact.trim()) {
      nextErrors.contact = copy.errors.contactRequired;
    } else if (!isValidContact(contact)) {
      nextErrors.contact = copy.errors.contactInvalid;
    }

    if (!fullName.trim()) nextErrors.fullName = copy.errors.name;
    if (!subject) nextErrors.subject = copy.errors.subject;
    if (subject === "other" && !customSubject.trim()) {
      nextErrors.customSubject = copy.errors.customSubject;
    }
    if (!message.trim()) nextErrors.message = copy.errors.message;

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setSubmission("sending");
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setSubmission("success");
  };

  return (
    <div className={cn(styles.formShell, locale === "ar" && styles.rtlForm)}>
      <div className={styles.formHeading}>
        <div>
          <h2 id="contact-form-title">{copy.heading}</h2>
        </div>
        <p>
          <b>*</b> {copy.required}
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label htmlFor="contact-method">
              {copy.contactLabel} <span>*</span>
            </label>
            <input
              id="contact-method"
              name="contact"
              type="text"
              value={contact}
              maxLength={CONTACT_LIMIT}
              dir="auto"
              placeholder={copy.contactPlaceholder}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? "contact-error" : undefined}
              onChange={(event) => {
                setContact(event.target.value);
                setErrors((current) => ({ ...current, contact: undefined }));
                clearSuccess();
              }}
              required
            />
            {errors.contact ? (
              <span id="contact-error" className={styles.fieldError}>
                {errors.contact}
              </span>
            ) : null}
          </div>

          <div className={styles.field}>
            <label htmlFor="full-name">
              {copy.nameLabel} <span>*</span>
            </label>
            <input
              id="full-name"
              name="fullName"
              type="text"
              value={fullName}
              maxLength={NAME_LIMIT}
              autoComplete="name"
              dir="auto"
              placeholder={copy.namePlaceholder}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "name-error" : undefined}
              onChange={(event) => {
                setFullName(event.target.value);
                setErrors((current) => ({ ...current, fullName: undefined }));
                clearSuccess();
              }}
              required
            />
            {errors.fullName ? (
              <span id="name-error" className={styles.fieldError}>
                {errors.fullName}
              </span>
            ) : null}
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label htmlFor="subject">
              {copy.subjectLabel} <span>*</span>
            </label>
            <div className={styles.selectWrap}>
              <select
                id="subject"
                name="subject"
                value={subject}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                onChange={(event) => {
                  const value = event.target.value;
                  setSubject(value);
                  if (value !== "other") setCustomSubject("");
                  setErrors((current) => ({
                    ...current,
                    subject: undefined,
                    customSubject: undefined,
                  }));
                  clearSuccess();
                }}
                required
              >
                <option value="">{copy.subjectPlaceholder}</option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span aria-hidden="true">⌄</span>
            </div>
            {errors.subject ? (
              <span id="subject-error" className={styles.fieldError}>
                {errors.subject}
              </span>
            ) : null}
          </div>

          {subject === "other" ? (
            <div
              className={`${styles.field} ${styles.fieldFull} ${styles.customSubject}`}
            >
              <div className={styles.labelRow}>
                <label htmlFor="custom-subject">
                  {copy.customSubjectLabel} <span>*</span>
                </label>
                <small>
                  {customSubject.length} / {SUBJECT_LIMIT}
                </small>
              </div>
              <input
                id="custom-subject"
                name="customSubject"
                type="text"
                value={customSubject}
                maxLength={SUBJECT_LIMIT}
                dir="auto"
                placeholder={copy.customSubjectPlaceholder}
                aria-invalid={Boolean(errors.customSubject)}
                aria-describedby={
                  errors.customSubject ? "custom-subject-error" : undefined
                }
                onChange={(event) => {
                  setCustomSubject(event.target.value);
                  setErrors((current) => ({
                    ...current,
                    customSubject: undefined,
                  }));
                  clearSuccess();
                }}
                required
              />
              {errors.customSubject ? (
                <span id="custom-subject-error" className={styles.fieldError}>
                  {errors.customSubject}
                </span>
              ) : null}
            </div>
          ) : null}

          <div
            className={`${styles.field} ${styles.fieldFull} ${styles.messageField}`}
          >
            <label htmlFor="message">
              {copy.messageLabel} <span>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={message}
              maxLength={MESSAGE_LIMIT}
              rows={8}
              dir="auto"
              placeholder={copy.messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby="message-help"
              onChange={handleMessageChange}
              onKeyDown={handleMessageKeyDown}
              required
            />
            <div className={styles.messageMeta}>
              <span
                id="message-help"
                className={errors.message ? styles.fieldError : undefined}
              >
                {errors.message ?? copy.submitShortcut}
              </span>
              <span
                className={
                  message.length > MESSAGE_LIMIT * 0.9
                    ? styles.counterNearLimit
                    : undefined
                }
              >
                {message.length} / {MESSAGE_LIMIT}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.formFooter}>
          <div className={styles.formNotice} aria-live="polite">
            {submission === "success" ? (
              <p className={styles.successMessage}>{copy.success}</p>
            ) : (
              <p>{copy.privacy}</p>
            )}
          </div>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={submission === "sending"}
          >
            <span>{submission === "sending" ? copy.sending : copy.submit}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
