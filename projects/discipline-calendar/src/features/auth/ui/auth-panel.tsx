"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { signIn, signUp } from "@/entities/user/api/auth-api";
import type { UserAccount } from "@/shared/types/auth";

interface AuthPanelProps {
  onAuthenticated: (user: UserAccount) => void;
}

type Mode = "login" | "register";

export const AuthPanel = ({ onAuthenticated }: AuthPanelProps) => {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || password.length < 4) {
      setError("Enter an email and a password with at least 4 characters.");
      return;
    }

    try {
      setIsSubmitting(true);
      const user = mode === "login" ? await signIn(email, password) : await signUp(email, password);
      onAuthenticated(user);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Authentication failed.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-panel sh-card">
      <h1>Discipline Calendar</h1>
      <p>Sign in to keep your personal discipline journal.</p>

      <div className="sh-seg">
        <button
          type="button"
          className="sh-btn"
          aria-pressed={mode === "login"}
          onClick={() => setMode("login")}
          disabled={isSubmitting}
        >
          Login
        </button>
        <button
          type="button"
          className="sh-btn"
          aria-pressed={mode === "register"}
          onClick={() => setMode("register")}
          disabled={isSubmitting}
        >
          Register
        </button>
      </div>

      <form className="form" onSubmit={submit}>
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={4}
          />
        </label>
        {error && <p className="auth-error">{error}</p>}
        <button type="submit" className="sh-btn ink" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </section>
  );
};
