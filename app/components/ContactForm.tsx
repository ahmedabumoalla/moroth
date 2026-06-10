"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      setStatus("error");
      setMessage(result?.message || "تعذر إرسال الرسالة حالياً.");
      return;
    }

    setStatus("success");
    setMessage(result?.message || "تم إرسال الرسالة بنجاح.");
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>الاسم</span>
          <input name="name" type="text" placeholder="اكتب اسمك" required />
        </label>
        <label>
          <span>البريد الإلكتروني</span>
          <input name="email" type="email" placeholder="example@email.com" required />
        </label>
      </div>
      <label>
        <span>عنوان الرسالة</span>
        <input name="subject" type="text" placeholder="عنوان مختصر" required />
      </label>
      <label>
        <span>الرسالة</span>
        <textarea name="message" placeholder="اكتب رسالتك هنا" rows={6} required />
      </label>
      <button className="primary-button form-button" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "جاري الإرسال..." : "إرسال"}
      </button>
      {message && <p className={`form-status ${status}`}>{message}</p>}
    </form>
  );
}
