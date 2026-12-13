"use client";

import { useActionState } from "react";
import { unlockPortfolio, type UnlockState } from "./actions";

export default function UnlockForm() {
  const [state, formAction, pending] = useActionState<UnlockState, FormData>(unlockPortfolio, {});

  return (
    <form action={formAction} className="pf2-unlock">
      <label htmlFor="portfolio-password" className="pf2-unlock-label">
        Password
      </label>
      <div className="pf2-unlock-row">
        <input
          id="portfolio-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="pf2-unlock-input"
          aria-describedby={state.error ? "portfolio-password-error" : undefined}
          aria-invalid={state.error ? true : undefined}
        />
        <button type="submit" className="pf2-btn" disabled={pending}>
          {pending ? "Checking…" : "View portfolio"}
        </button>
      </div>
      {state.error && (
        <p id="portfolio-password-error" role="alert" className="pf2-unlock-error">
          {state.error}
        </p>
      )}
    </form>
  );
}
