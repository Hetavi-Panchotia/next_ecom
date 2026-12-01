"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { type LoginInput, loginSchema } from "@/lib/validations/auth.validation";

export default function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setStatusMessage(
      `Validated login for ${data.email}${callbackUrl ? ` (redirect target: ${callbackUrl})` : ""}. Auth.js sign-in will be connected in the backend phase.`
    );
  };

  return (
    <div className="space-y-5">
      {statusMessage && (
        <div
          role="status"
          className="rounded border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700"
        >
          {statusMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-zinc-900"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            {...register("email")}
            placeholder="you@example.com"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {errors.email && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-zinc-900"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            {...register("password")}
            placeholder="Enter your password"
            className="mt-1 w-full rounded border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {errors.password && (
            <p
              id="login-password-error"
              role="alert"
              className="mt-1 text-xs text-red-600"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-zinc-200" />
        <span className="mx-3 text-xs uppercase text-zinc-400">or</span>
        <div className="flex-grow border-t border-zinc-200" />
      </div>

      <button
        type="button"
        onClick={() =>
          setStatusMessage(
            "Google OAuth will be connected once Auth.js is configured."
          )
        }
        className="w-full rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-zinc-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-zinc-900 underline underline-offset-4"
        >
          Register
        </Link>
      </p>
    </div>
  );
}

