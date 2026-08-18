"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";

const GENERIC_ERROR = "Щось пішло не так. Спробуйте, будь ласка, ще раз або напишіть нам на WhatsApp.";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/kontakty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? GENERIC_ERROR);
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage(GENERIC_ERROR);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success}>
        <h3>Дякуємо за запит</h3>
        <p>Ми отримали ваше повідомлення і зв&apos;яжемося з вами протягом одного робочого дня.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label className={styles.field}>
        <span>Ім&apos;я *</span>
        <input type="text" name="name" required autoComplete="name" />
      </label>

      <label className={styles.field}>
        <span>Email *</span>
        <input type="email" name="email" required autoComplete="email" />
      </label>

      <label className={styles.field}>
        <span>Телефон</span>
        <input type="tel" name="phone" autoComplete="tel" />
      </label>

      <label className={styles.field}>
        <span>Повідомлення *</span>
        <textarea name="message" rows={4} required />
      </label>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Залиште це поле порожнім</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && <p className={styles.error}>{errorMessage}</p>}

      <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
        {status === "submitting" ? "Надсилаємо…" : "Надіслати запит"}
      </button>
    </form>
  );
}
