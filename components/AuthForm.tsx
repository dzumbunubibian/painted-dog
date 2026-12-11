"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, signup } from "../app/actions";
import { btn } from "./ui";

const label = "grid gap-1 text-sm font-semibold";
const input = "rounded border border-[#5a4a38] bg-[#17130f] p-3 text-base text-bone";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(isSignup ? signup : login, undefined);

  return (
    <main className="dusk-auth grid min-h-screen place-items-center p-6">
      <form action={action} className="grid w-full max-w-sm gap-4 rounded-lg bg-ink/90 p-8">
        <h1 className="font-display text-3xl font-bold">{isSignup ? "Join the pack" : "Welcome back"}</h1>
        {isSignup && (
          <label className={label}>
            Full name
            <input className={input} name="name" autoComplete="name" required />
          </label>
        )}
        <label className={label}>
          Email
          <input className={input} name="email" type="email" autoComplete="email" required />
        </label>
        <label className={label}>
          Password{isSignup && " (8 or more characters)"}
          <input
            className={input}
            name="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            minLength={isSignup ? 8 : undefined}
            required
          />
        </label>
        {state?.error && <p className="text-sm text-[#ffb38a]" role="alert">{state.error}</p>}
        <button className={btn} disabled={pending}>
          {pending ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </button>
        <p className="text-sm">
          {isSignup ? (
            <>Already have an account? <Link className="text-orange-lt underline" href="/login">Log in</Link></>
          ) : (
            <>New here? <Link className="text-orange-lt underline" href="/signup">Create an account</Link></>
          )}
        </p>
      </form>
    </main>
  );
}