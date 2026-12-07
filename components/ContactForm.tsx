"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { PROJECT_TYPES } from "@/lib/data";
import { validateEmail } from "@/lib/validateEmail";

type FieldName = "name" | "email" | "projectType" | "message";
type Feedback = { text: string; type: "success" | "error" | "" };

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

export default function ContactForm() {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [errorField, setErrorField] = useState<FieldName | null>(null);
  const [feedback, setFeedback] = useState<Feedback>({ text: "", type: "" });
  const [sending, setSending] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const projectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const botcheckRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const errorClass = (field: FieldName) => (errorField === field ? "input-error" : undefined);

  function showMessage(text: string, type: Feedback["type"]) {
    clearTimeout(timerRef.current);
    setFeedback({ text, type });
  }

  function clearMessage() {
    setFeedback({ text: "", type: "" });
  }

  function setFieldError(field: FieldName, text: string) {
    const refs = { name: nameRef, email: emailRef, projectType: projectRef, message: messageRef };
    setErrorField(field);
    showMessage(text, "error");
    refs[field].current?.focus();
  }

  /* Remove the red border as soon as the user edits a field */
  function handleChange(
    field: FieldName,
  ): (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      if (errorField === field) setErrorField(null);
      if (feedback.type === "error") clearMessage();
    };
  }

  /* Live check when leaving the email field */
  function handleEmailBlur() {
    const value = values.email.trim();
    if (!value) return;

    const result = validateEmail(value);
    if (!result.valid) {
      setErrorField("email");
      showMessage(result.message, "error");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorField(null);

    /* Spam trap: bots tick this hidden box */
    if (botcheckRef.current?.checked) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const projectType = values.projectType;
    const message = values.message.trim();

    /* ---------- VALIDATION ---------- */

    if (!name) return setFieldError("name", "Please enter your name.");
    if (name.length < 2) return setFieldError("name", "Your name must be at least 2 characters.");

    const emailResult = validateEmail(email);
    if (!emailResult.valid) return setFieldError("email", emailResult.message);

    if (!projectType) return setFieldError("projectType", "Please select a project type.");

    if (!message) return setFieldError("message", "Please enter your message.");
    if (message.length < 10) {
      return setFieldError("message", "Your message must be at least 10 characters.");
    }

    /* ---------- SENDING ---------- */

    setSending(true);
    showMessage("Sending your message...", "success");

    try {
      /* If the Web3Forms key is not added yet, run in demo mode */
      if (!ACCESS_KEY) {
        console.warn("Demo mode: add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to send real emails.");
        await new Promise((resolve) => setTimeout(resolve, 900));
      } else {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            subject: "New message from portfolio",
            name,
            email,
            projectType,
            message,
          }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Request failed");
        }
      }

      showMessage("Success! Your message has been sent. I will reply soon.", "success");
      setValues({ name: "", email: "", projectType: "", message: "" });
    } catch {
      showMessage("Error: your message could not be sent. Please try again later.", "error");
    } finally {
      setSending(false);
      timerRef.current = setTimeout(clearMessage, 6000);
    }
  }

  return (
    <form className="contact-form-card reveal" id="contactForm" noValidate onSubmit={handleSubmit}>
      <input
        ref={botcheckRef}
        type="checkbox"
        name="botcheck"
        id="botcheck"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Name + Email */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <div className="input-box">
            <span className="input-icon">
              <i className="fas fa-user"></i>
            </span>
            <input
              ref={nameRef}
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={errorClass("name")}
              value={values.name}
              onChange={handleChange("name")}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <div className="input-box">
            <span className="input-icon">
              <i className="fas fa-envelope"></i>
            </span>
            <input
              ref={emailRef}
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={errorClass("email")}
              value={values.email}
              onChange={handleChange("email")}
              onBlur={handleEmailBlur}
            />
          </div>
        </div>
      </div>

      {/* Project Type */}
      <div className="form-group">
        <label htmlFor="projectType">Project Type</label>
        <div className="input-box">
          <span className="input-icon">
            <i className="fas fa-layer-group"></i>
          </span>
          <select
            ref={projectRef}
            id="projectType"
            name="projectType"
            required
            className={errorClass("projectType")}
            value={values.projectType}
            onChange={handleChange("projectType")}
          >
            <option value="">Select project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="form-group">
        <label htmlFor="message">Your Message</label>
        <div className="input-box textarea-box">
          <span className="input-icon message-icon">
            <i className="fas fa-pen"></i>
          </span>
          <textarea
            ref={messageRef}
            id="message"
            name="message"
            rows={5}
            placeholder="Tell me about your project..."
            required
            className={errorClass("message")}
            value={values.message}
            onChange={handleChange("message")}
          ></textarea>
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="submit-btn" disabled={sending}>
        <span>{sending ? "Sending..." : "Send Message"}</span>
        <i className="fas fa-paper-plane"></i>
      </button>

      <p
        className={`form-message${feedback.type ? ` ${feedback.type}` : ""}`}
        id="formMessage"
        role="status"
        aria-live="polite"
      >
        {feedback.text}
      </p>
    </form>
  );
}
