"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/Button";
import {
  budgetOptions,
  needOptions,
  MAX_DETAILS_LENGTH,
  REPLY_TIME,
} from "@/content/enquiry";
import { submitEnquiry } from "./actions";
import {
  budgetSchema,
  detailsSchema,
  emailSchema,
  nameSchema,
  needSchema,
  phoneSchema,
} from "./schema";
import styles from "./EnquiryForm.module.css";

type FormValues = {
  need: string;
  budget: string;
  details: string;
  name: string;
  email: string;
  phone: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type ValidationResult = {
  success: boolean;
  error?: { issues?: Array<{ message?: string }> };
};

const TOTAL_STEPS = 4;

const EMPTY_VALUES: FormValues = {
  need: "",
  budget: "",
  details: "",
  name: "",
  email: "",
  phone: "",
};

const STEP_QUESTIONS = [
  "What do you need?",
  "What is your rough budget?",
  "Tell us a little about it.",
  "Where should we reply?",
] as const;

const STEP_FIELDS: Array<Array<keyof FormValues>> = [
  ["need"],
  ["budget"],
  ["details"],
  ["name", "email", "phone"],
];

function firstIssue(result: ValidationResult): string | undefined {
  if (result.success) {
    return undefined;
  }

  return result.error?.issues?.[0]?.message ?? "Please check this field.";
}

function validateField(
  field: keyof FormValues,
  value: string,
): string | undefined {
  switch (field) {
    case "need":
      return firstIssue(needSchema.safeParse(value));
    case "budget":
      return firstIssue(budgetSchema.safeParse(value));
    case "details":
      return firstIssue(detailsSchema.safeParse(value));
    case "name":
      return firstIssue(nameSchema.safeParse(value));
    case "email":
      return firstIssue(emailSchema.safeParse(value));
    case "phone":
      return firstIssue(phoneSchema.safeParse(value));
  }
}

function validateStep(step: number, values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  for (const field of STEP_FIELDS[step] ?? []) {
    const message = validateField(field, values[field]);

    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className={styles.error} role="alert">
      <span className={styles.errorMarker} aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, formAction, pending] = useActionState(submitEnquiry, null);

  const formRef = useRef<HTMLFormElement>(null);
  const startedAtRef = useRef<number | null>(null);
  const startedAtInputRef = useRef<HTMLInputElement>(null);
  const stepHeadingRef = useRef<HTMLSpanElement>(null);
  const previousStepRef = useRef(step);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const wasSuccessRef = useRef(false);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (previousStepRef.current === step) {
      return;
    }

    previousStepRef.current = step;
    stepHeadingRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (state?.ok && !wasSuccessRef.current) {
      wasSuccessRef.current = true;
      successHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function focusFirstError(stepErrors: FieldErrors) {
    const firstField = (
      ["need", "budget", "details", "name", "email", "phone"] as const
    ).find((field) => stepErrors[field]);

    if (!firstField) {
      return;
    }

    const control = formRef.current?.querySelector<HTMLElement>(
      `[name="${firstField}"]`,
    );
    control?.focus();
  }

  function handleNext() {
    const stepErrors = validateStep(step, values);
    setErrors(stepErrors);

    if (Object.keys(stepErrors).length > 0) {
      focusFirstError(stepErrors);
      return;
    }

    if (step < TOTAL_STEPS - 1) {
      setDirection("forward");
      setStep(step + 1);
    }
  }

  function handleBack() {
    if (step === 0) {
      return;
    }

    setDirection("back");
    setErrors({});
    setStep(step - 1);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (startedAtInputRef.current) {
      startedAtInputRef.current.value = String(
        startedAtRef.current ?? Date.now(),
      );
    }

    if (pending) {
      event.preventDefault();
      return;
    }

    if (step < TOTAL_STEPS - 1) {
      event.preventDefault();
      handleNext();
      return;
    }

    const stepErrors = validateStep(step, values);
    setErrors(stepErrors);

    if (Object.keys(stepErrors).length > 0) {
      event.preventDefault();
      focusFirstError(stepErrors);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (
      event.key !== "Enter" ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    ) {
      return;
    }

    const target = event.target as HTMLElement;

    if (target.tagName === "TEXTAREA" || target.tagName === "BUTTON") {
      return;
    }

    event.preventDefault();
    formRef.current?.requestSubmit();
  }

  const stepNumber = String(step + 1).padStart(2, "0");
  const totalSteps = String(TOTAL_STEPS).padStart(2, "0");
  const stepHasChoice =
    (step === 0 && values.need !== "") ||
    (step === 1 && values.budget !== "") ||
    step === 2;
  const firstName = values.name.trim().split(/\s+/)[0] ?? "";
  const email = values.email.trim();

  if (state?.ok) {
    return (
      <div className={styles.card}>
        <div className={styles.cardInner}>
          <div className={styles.success} role="status">
            <h3
              ref={successHeadingRef}
              tabIndex={-1}
              className={styles.heading}
            >
              Thank you, {firstName}.
            </h3>
            <p className={styles.successText}>
              We have your enquiry and will reply to {email} {REPLY_TIME}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardInner}>
        <div className={styles.header}>
          <h3 className={styles.heading}>Start a project</h3>
          <p className={styles.subheading}>
            Four quick questions. It takes about a minute.
          </p>
        </div>

        <div className={styles.progress}>
          <span className={styles.progressLabel}>
            {stepNumber} / {totalSteps}
          </span>
          <div className={styles.segments} aria-hidden="true">
            {Array.from({ length: TOTAL_STEPS }, (_, index) => (
              <span key={index} className={styles.segment}>
                <span
                  className={[
                    styles.segmentFill,
                    index <= step ? styles.segmentFillActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                />
              </span>
            ))}
          </div>
        </div>

        <p className="visually-hidden" aria-live="polite" aria-atomic="true">
          Step {step + 1} of {TOTAL_STEPS}
        </p>

        <form
          ref={formRef}
          className={styles.form}
          action={formAction}
          onSubmit={handleSubmit}
          onKeyDown={handleKeyDown}
          aria-busy={pending}
          noValidate
        >
          <div className={styles.stepArea}>
            <div
              key={step}
              className={[
                styles.stepPanel,
                direction === "back" ? styles.stepPanelBack : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {step === 0 ? (
                <fieldset
                  className={styles.fieldset}
                  aria-describedby={
                    errors.need ? "enquiry-need-error" : undefined
                  }
                >
                  <legend className={styles.question}>
                    <span
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className={styles.questionText}
                    >
                      {STEP_QUESTIONS[0]}
                    </span>
                  </legend>
                  <div className={styles.choices}>
                    {needOptions.map((option) => {
                      const selected = values.need === option.value;

                      return (
                        <label
                          key={option.value}
                          className={[
                            styles.choice,
                            selected ? styles.choiceSelected : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          <input
                            type="radio"
                            name="need"
                            value={option.value}
                            checked={selected}
                            onChange={(event) =>
                              updateValue("need", event.target.value)
                            }
                            className={styles.choiceInput}
                            required
                          />
                          <span
                            className={styles.choiceMarker}
                            aria-hidden="true"
                          />
                          <span className={styles.choiceLabel}>
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <FieldError
                    id="enquiry-need-error"
                    message={errors.need}
                  />
                </fieldset>
              ) : null}

              {step === 1 ? (
                <fieldset
                  className={styles.fieldset}
                  aria-describedby={
                    errors.budget ? "enquiry-budget-error" : undefined
                  }
                >
                  <legend className={styles.question}>
                    <span
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className={styles.questionText}
                    >
                      {STEP_QUESTIONS[1]}
                    </span>
                  </legend>
                  <div className={styles.choices}>
                    {budgetOptions.map((option) => {
                      const selected = values.budget === option.value;

                      return (
                        <label
                          key={option.value}
                          className={[
                            styles.choice,
                            selected ? styles.choiceSelected : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          <input
                            type="radio"
                            name="budget"
                            value={option.value}
                            checked={selected}
                            onChange={(event) =>
                              updateValue("budget", event.target.value)
                            }
                            className={styles.choiceInput}
                            required
                          />
                          <span
                            className={styles.choiceMarker}
                            aria-hidden="true"
                          />
                          <span className={styles.choiceLabel}>
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <FieldError
                    id="enquiry-budget-error"
                    message={errors.budget}
                  />
                </fieldset>
              ) : null}

              {step === 2 ? (
                <div className={styles.textStep}>
                  <p className={styles.question}>
                    <span
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className={styles.questionText}
                    >
                      {STEP_QUESTIONS[2]}
                    </span>
                  </p>
                  <div className={styles.field}>
                    <label
                      htmlFor="enquiry-details"
                      className={styles.fieldLabel}
                    >
                      Your project (optional)
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="details"
                      rows={4}
                      maxLength={MAX_DETAILS_LENGTH}
                      placeholder="What are you building, and who is it for?"
                      value={values.details}
                      onChange={(event) =>
                        updateValue("details", event.target.value)
                      }
                      className={`${styles.input} ${styles.textarea}`}
                      aria-invalid={errors.details ? true : undefined}
                      aria-describedby={
                        errors.details ? "enquiry-details-error" : undefined
                      }
                    />
                    <FieldError
                      id="enquiry-details-error"
                      message={errors.details}
                    />
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className={styles.textStep}>
                  <p className={styles.question}>
                    <span
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className={styles.questionText}
                    >
                      {STEP_QUESTIONS[3]}
                    </span>
                  </p>
                  <div className={styles.fieldsGrid}>
                    <div className={styles.field}>
                      <label
                        htmlFor="enquiry-name"
                        className={styles.fieldLabel}
                      >
                        Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={(event) =>
                          updateValue("name", event.target.value)
                        }
                        className={styles.input}
                        required
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={
                          errors.name ? "enquiry-name-error" : undefined
                        }
                      />
                      <FieldError
                        id="enquiry-name-error"
                        message={errors.name}
                      />
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor="enquiry-email"
                        className={styles.fieldLabel}
                      >
                        Email
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        value={values.email}
                        onChange={(event) =>
                          updateValue("email", event.target.value)
                        }
                        className={styles.input}
                        required
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={
                          errors.email ? "enquiry-email-error" : undefined
                        }
                      />
                      <FieldError
                        id="enquiry-email-error"
                        message={errors.email}
                      />
                    </div>

                    <div className={`${styles.field} ${styles.fieldFull}`}>
                      <label
                        htmlFor="enquiry-phone"
                        className={styles.fieldLabel}
                      >
                        Phone or WhatsApp (optional)
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        value={values.phone}
                        onChange={(event) =>
                          updateValue("phone", event.target.value)
                        }
                        className={styles.input}
                        aria-invalid={errors.phone ? true : undefined}
                        aria-describedby={
                          errors.phone ? "enquiry-phone-error" : undefined
                        }
                      />
                      <FieldError
                        id="enquiry-phone-error"
                        message={errors.phone}
                      />
                    </div>
                  </div>
                  <p className={styles.note}>
                    We only use your details to reply to your enquiry.
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {step === 3 ? (
            <>
              <input type="hidden" name="need" value={values.need} />
              <input type="hidden" name="budget" value={values.budget} />
              <input type="hidden" name="details" value={values.details} />
            </>
          ) : null}

          {state && !state.ok ? (
            <p className={styles.formError} role="alert">
              <span className={styles.errorMarker} aria-hidden="true" />
              <span>{state.message}</span>
            </p>
          ) : null}

          <div className={styles.actions}>
            {step > 0 ? (
              <Button
                key="enquiry-back"
                type="button"
                variant="plain"
                theme="white"
                fill="outline"
                onClick={handleBack}
              >
                Back
              </Button>
            ) : null}

            {step < TOTAL_STEPS - 1 ? (
              <Button
                key="enquiry-next"
                type="button"
                variant="icon-after"
                theme="white"
                fill="filled"
                className={[
                  styles.actionPrimary,
                  stepHasChoice ? "" : styles.actionSoft,
                ]
                  .filter(Boolean)
                  .join(" ")}
                icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
                onClick={handleNext}
              >
                Next
              </Button>
            ) : (
              <Button
                key="enquiry-submit"
                type="submit"
                variant="icon-after"
                theme="orange"
                fill="filled"
                className={`${styles.actionPrimary} ${styles.actionSend}`}
                icon={<HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />}
                disabled={pending}
              >
                Send enquiry
              </Button>
            )}
          </div>

          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="enquiry-website">Website</label>
            <input
              id="enquiry-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <input
            ref={startedAtInputRef}
            type="hidden"
            name="startedAt"
            defaultValue=""
          />
        </form>
      </div>
    </div>
  );
}
