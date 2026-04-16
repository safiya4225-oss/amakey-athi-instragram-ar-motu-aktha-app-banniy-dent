"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/layout/Logo";

export default function RegisterPage() {
  const { register, loginWithGoogle, loginWithFacebook, isLoading } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");
  const [captchaDone, setCaptchaDone] = useState(false);
  const [captchaChecking, setCaptchaChecking] = useState(false);
  const [importingFriends, setImportingFriends] = useState(false);
  const [friendsImported, setFriendsImported] = useState(false);

  const handleCaptcha = async () => {
    setCaptchaChecking(true);
    await new Promise((r) => setTimeout(r, 1200));
    setCaptchaDone(true);
    setCaptchaChecking(false);
  };

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) { setError("Please fill all fields."); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError("");
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) { setError("Please choose a username."); return; }
    if (!dob) { setError("Please enter your date of birth."); return; }
    if (!captchaDone) { setError("Please verify you are human."); return; }
    setError("");
    const ok = await register(username, email, password, dob);
    if (ok) router.push("/");
  };

  const handleGoogle = async () => { await loginWithGoogle(); router.push("/"); };
  const handleFacebook = async () => { await loginWithFacebook(); router.push("/"); };

  const handleImportFacebookFriends = async () => {
    setImportingFriends(true);
    await new Promise(r => setTimeout(r, 1500));
    setImportingFriends(false);
    setFriendsImported(true);
    // Simulate adding 50 followers from Facebook
    if (Math.random() > 0.5) {
      // This would normally update user state, but for demo we just show message
      setError("");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-2">
            <Logo size="lg" />
          </div>
          <p className="text-neutral-400 text-sm mt-2">Sign up to see photos and videos</p>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-8">
          <h2 className="text-xl font-semibold mb-2 text-center">Create account</h2>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? "bg-gradient-to-br from-purple-500 to-pink-500" : "bg-neutral-800"}`}>1</div>
            <div className={`flex-1 h-0.5 ${step >= 2 ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-neutral-800"}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? "bg-gradient-to-br from-pink-500 to-orange-500" : "bg-neutral-800"}`}>2</div>
          </div>

          {/* Social */}
          {step === 1 && (
            <>
              <div className="flex flex-col gap-3 mb-5">
                <button onClick={handleGoogle} disabled={isLoading} className="flex items-center justify-center gap-3 w-full py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-100 transition-colors disabled:opacity-60">
                  <svg viewBox="0 0 48 48" className="w-5 h-5">
                    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
                  </svg>
                  Sign up with Google
                </button>
                <button onClick={handleFacebook} disabled={isLoading} className="flex items-center justify-center gap-3 w-full py-2.5 rounded-xl bg-[#1877F2] text-white font-semibold text-sm hover:bg-[#1565D8] transition-colors disabled:opacity-60">
                  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Sign up with Facebook
                </button>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-neutral-800" />
                <span className="text-neutral-500 text-xs">OR</span>
                <div className="flex-1 h-px bg-neutral-800" />
              </div>

              <form onSubmit={handleStep1} className="flex flex-col gap-3">
                <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors" />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors" />
                <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors" />
                {error && <p className="text-red-400 text-xs text-center">{error}</p>}
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity mt-1">Next</button>
              </form>
            </>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Choose a username</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">@</span>
                  <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, "_"))} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-8 pr-4 py-3 text-sm text-white placeholder-neutral-500 outline-none focus:border-neutral-500 transition-colors" />
                </div>
              </div>
               <div>
                 <label className="block text-xs text-neutral-400 mb-1">Date of birth</label>
                 <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-neutral-500 transition-colors" />
                 <p className="text-xs text-neutral-600 mt-1">You must be 13 or older to use Instran.</p>
               </div>

              {/* Facebook Friends Import */}
              {!friendsImported && (
                <button
                  type="button"
                  onClick={handleImportFacebookFriends}
                  disabled={importingFriends}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#1877F2] text-white font-semibold rounded-xl hover:bg-[#1565D8] transition-colors disabled:opacity-60"
                >
                  {importingFriends ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Importing...</>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      Find Facebook Friends
                    </>
                  )}
                </button>
              )}

              {friendsImported && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 text-center">
                  <p className="text-sm text-green-400 font-semibold">✓ 50 Facebook friends imported!</p>
                  <p className="text-xs text-neutral-400 mt-1">You&apos;re now following 5 suggested creators</p>
                </div>
              )}

              {/* Human Verification */}
              <div className="border border-neutral-700 rounded-xl p-4 flex items-center justify-between bg-neutral-900">
                <div className="flex items-center gap-3">
                  <div onClick={!captchaDone && !captchaChecking ? handleCaptcha : undefined} className={`w-6 h-6 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${captchaDone ? "bg-green-500 border-green-500" : captchaChecking ? "border-neutral-500" : "border-neutral-500 hover:border-neutral-300"}`}>
                    {captchaDone && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                    {captchaChecking && <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                  </div>
                  <span className="text-sm text-neutral-300">{captchaDone ? "Verified" : captchaChecking ? "Verifying..." : "I'm not a robot"}</span>
                </div>
                <div className="text-xs text-neutral-600 text-right"><div>reCAPTCHA</div><div>Privacy · Terms</div></div>
              </div>

              {error && <p className="text-red-400 text-xs text-center">{error}</p>}
              <p className="text-xs text-neutral-600 text-center">By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.</p>
              <button type="submit" disabled={isLoading} className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60">
                {isLoading ? <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Creating account...</span> : "Create account"}
              </button>
              <button type="button" onClick={() => { setStep(1); setError(""); }} className="text-sm text-neutral-500 hover:text-white transition-colors">Back</button>
            </form>
          )}
        </div>

        <div className="text-center mt-4 text-sm text-neutral-500">
          Already have an account?{" "}
          <Link href="/login" className="text-white font-semibold hover:underline">Log in</Link>
        </div>
      </div>
    </div>
  );
}
