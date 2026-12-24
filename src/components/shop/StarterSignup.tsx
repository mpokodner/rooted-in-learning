"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";

type Props = {
  /** Where on the site the form sits, for the subscriber source and analytics. */
  location: string;
  buttonText?: string;
  tone?: "light" | "dark";
};

/**
 * Free Rooted Rhythms starter signup. Posts to /api/newsletter with
 * leadMagnet "rooted-rhythms-starter", which sends the welcome email and enrolls
 * the subscriber in the starter sequence (see src/lib/starter-sequence.ts).
 */
export default function StarterSignup({
  location,
  buttonText = "Send me the free starter",
  tone = "light",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const started = useRef(false);
  const inputId = `starter-email-${location}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: `starter-${location}`,
          leadMagnet: "rooted-rhythms-starter",
          website: new FormData(e.currentTarget).get("website"),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMessage(data.message);
        setEmail("");
        track("starter_signup", { location, content_category: "starter" });
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("StarterSignup.submit", { error });
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className={`starter-form starter-form--${tone}`} role="status">
        <p className="starter-success">{message}</p>
        <p className="starter-note">
          While you wait, <Link href="/shop">see what&apos;s coming to the shop</Link>.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`starter-form starter-form--${tone}`}
      onSubmit={handleSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        track("starter_cta_click", { location, content_category: "starter" });
      }}
    >
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor={`${inputId}-website`}>Website</label>
        <input id={`${inputId}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="starter-row">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@school.org"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={status === "loading"}
          suppressHydrationWarning
        />
        <button type="submit" className="btn btn-terra" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : buttonText}
        </button>
      </div>
      <p className="starter-note">
        One email with the starter, then a few short notes. Unsubscribe anytime. Please don&apos;t
        include student information.
      </p>
      {status === "error" ? (
        <p className="starter-error" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
