"use client";

import { useState, type FormEvent } from "react";
import { store } from "@/lib/content";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const empty: FormState = { name: "", email: "", message: "" };

export default function VisitForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<null | { name: string; mailto: string }>(
    null
  );

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${store.email}?subject=${encodeURIComponent(
      "Note from the Morrow & Co. demo site"
    )}&body=${encodeURIComponent(
      [
        `Name: ${form.name || "—"}`,
        `Reply to: ${form.email || "—"}`,
        "",
        form.message,
      ].join("\n")
    )}`;
    setStatus({ name: form.name, mailto });
  };

  if (status) {
    return (
      <div className="form-status" role="status">
        <strong>Demo form — nothing was sent</strong>
        <p style={{ margin: 0 }}>
          Thank you, {status.name || "friend"}. This is a demonstration site:
          your note was captured in this browser only and has not been
          delivered anywhere. To write to the real shop, open the pre-filled
          email below.
        </p>
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginTop: "1.2rem",
            flexWrap: "wrap",
          }}
        >
          <a
            className="text-link"
            href={status.mailto}
            target="_blank"
            rel="noreferrer"
          >
            Open pre-filled email ↗
          </a>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setStatus(null);
              setForm(empty);
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="v-name">Your name</label>
          <input
            id="v-name"
            type="text"
            value={form.name}
            onChange={set("name")}
            required
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="v-email">Email</label>
          <input
            id="v-email"
            type="email"
            value={form.email}
            onChange={set("email")}
            required
            autoComplete="email"
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="v-message">Message</label>
        <textarea
          id="v-message"
          rows={5}
          value={form.message}
          onChange={set("message")}
          required
        />
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.4rem",
          flexWrap: "wrap",
        }}
      >
        <button type="submit" className="btn-solid">
          Send a note
        </button>
        <p className="form-footnote" style={{ margin: 0 }}>
          This is a demo — submitting shows you what would happen; nothing is
          sent.
        </p>
      </div>
    </form>
  );
}
