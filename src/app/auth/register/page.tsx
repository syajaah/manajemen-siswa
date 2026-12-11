"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function getPasswordStrength(password: string) {
  if (password.length >= 12) {
    return { text: "Strong", color: "text-green-600" };
  }
  if (password.length >= 8) {
    return { text: "Medium", color: "text-yellow-600" };
  }
  if (password.length <= 8) {
    return { text: "Weak", color: "text-red-600" };
  }
  return { text: "", color: "" };
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as keyof RegisterFormData;
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!acceptedTerms) {
      alert("You must accept the terms and conditions to register.");
      return;
    }

    if (!formData.password || formData.password !== formData.confirmPassword) {
      alert("Password do not match");
      return;
    }

    console.log("Form submitted:", {
      name: formData.name,
      email: formData.email,
    });
    router.push("/auth/login");
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const isFormValid =
    acceptedTerms &&
    Boolean(formData.password) &&
    formData.password === formData.confirmPassword;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4">
      <section className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 shadow-xl shadow-blue-100/70 backdrop-blur-sm sm:p-8">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Login
        </Link>

        <div className="mb-6 mt-5 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-200">
            <User className="size-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Create Account
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Join us today! It takes only a few steps.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="text-xs font-medium text-gray-700"
            >
              Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-medium text-gray-700"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email Address"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="text-xs font-medium text-gray-700"
            >
              Password
            </label>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Your Password"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {formData.password && (
              <div
                className={`mt-1 text-xs font-medium ${passwordStrength.color}`}
              >
                {passwordStrength.text}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="text-xs font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <div className="relative">
              <ShieldCheck className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm Password"
                className="w-full rounded-xl border border-gray-200 bg-white/70 py-2.5 pl-10 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {formData.confirmPassword &&
              (formData.password !== formData.confirmPassword ? (
                <div className="mt-1 text-xs font-medium text-red-600">
                  Password do not match
                </div>
              ) : (
                <div className="mt-1 text-xs font-medium text-green-600">
                  Password match
                </div>
              ))}
          </div>

          <div className="flex items-start gap-2 pt-1">
            <input
              id="terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              className="mt-0.5 size-4 accent-blue-600"
            />
            <label htmlFor="terms" className="text-xs leading-5 text-gray-600">
              I agree to the Terms and Conditions
            </label>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-gray-500">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}
