"use client";
import { useId, useRef, useState, type FormEvent } from "react";
import { isEmail } from "@/lib/email";

export function EmailForm({
  button,
  done,
  stacked,
  source = "updates",
  label,
}: {
  button: string;
  done: string;
  stacked?: boolean;
  source?: "updates" | "signup";
  label?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = input.current!.value.trim();
    if (!isEmail(email)) {
      setInvalid(true);
      setError(
        email
          ? "That email doesn't look right. It should look like you@studio.com."
          : "Enter your email address.",
      );
      input.current!.focus();
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState("done");
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setState("idle");
    }
  }

  const clear = () => {
    setInvalid(false);
    setError("");
  };

  if (state === "done")
    return (
      <p className="form-done" role="status">
        {done}
      </p>
    );
  return (
    <form className={`email-form ${stacked ? "is-stacked" : ""}`} onSubmit={submit} noValidate>
      <label htmlFor={id} className={stacked || label ? "" : "sr-only"}>
        {label ?? "Your email"}
      </label>
      <div className="email-row">
        <input
          ref={input}
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@studio.com"
          required
          aria-invalid={invalid}
          onInput={clear}
          aria-describedby={error ? `${id}-e` : undefined}
        />
        {error && (
          <p className="form-error" id={`${id}-e`} role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : button}
        </button>
      </div>
    </form>
  );
}
