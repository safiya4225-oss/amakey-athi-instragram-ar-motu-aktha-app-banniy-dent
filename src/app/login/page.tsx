"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login, loginWithGoogle, loginWithFacebook, isLoading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [captchaDone, setCaptchaDone] = useState(false);
  const [captchaChecking, setCaptchaChecking] = useState(false);

  const handleCaptcha = async () => {
    setCaptchaChecking(true);
    await new Promise((r) => setTimeout(r, 1200));
    setCaptchaDone(true);
    setCaptchaChecking(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaDone) { setError("Please verify you are human."); return; }
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    const ok = await login(email, password);
    if (ok) router.push("/");
  };

  const handleGoogle = async () => {
    await loginWithGoogle();
    router.push("/");
  };
  const handleFacebook = async () => {
    await loginWithFacebook();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            InstaClone
          </h1>
          <p className="text-neutral-500 text-sm mt-2">Share your world</p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-8">
          <h2 className="text-xl font-semibold mb-6 text-center">Log in</h2>

          {/* Social Login */}
          <div className="flex flex-col gap-3 mb-6">
            <button
              onClick={handleGoogle}
              disabled={isLoading}
              className="flex items-center justify-center gap-3 w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-100 transition-colors disabled:opacity-60"
            >
              <svg viewBox="0 0 48 48" className="w-5 h-5">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
              </svg>
              Continue with Google
            </button>
            <button
              onClick={handleFacebook}
              disabled={isLoading}
              className="flex items-center justify-center gap-3 w-full py-2.5 rounded-xl bg-[#1877F2] text-white font-semibold text-sm hover:bg-[#1565D8] transition-colors disabled:opacity-60"
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-neutral-800" />
            <span className="text-neutral-500 text-xs">OR</span>
            <div className="flex-1 h-px bg-neutral-800" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors"
            />

            {/* Human Verification */}
            <div className="border border-neutral-700 rounded-xl p-4 flex items-center justify-between bg-neutral-900">
              <div className="flex items-center gap-3">
                <div
                  onClick={!captchaDone && !captchaChecking ? handleCaptcha : undefined}
                  className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                    captchaDone
                      ? "bg-green-500 border-green-500"
                      : captchaChecking
                      ? "border-neutral-500 animate-spin"
                      : "border-neutral-500 hover:border-neutral-300"
                  }`}
                >
                  {captchaDone && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {captchaChecking && <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                </div>
                <span className="text-sm text-neutral-300">
                  {captchaDone ? "Verified" : captchaChecking ? "Verifying..." : "I'm not a robot"}
                </span>
              </div>
              <div className="text-xs text-neutral-600 text-right">
                <div>reCAPTCHA</div>
                <div>Privacy · Terms</div>
              </div>
            </div>

            {error && <p className="text-red-400 text-xs text-center">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60 mt-1"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Logging in...
                </span>
              ) : (
                "Log in"
              )}
            </button>

            <Link href="#" className="text-center text-xs text-blue-400 hover:underline mt-1">
              Forgot password?
            </Link>
          </form>
        </div>

        <div className="text-center mt-4 text-sm text-neutral-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-white font-semibold hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
