'use client';

import { useState } from 'react';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';

const spaceGrotesk = Space_Grotesk({
     subsets: ['latin'],
     weight: ['500', '600', '700'],
     variable: '--font-display',
});
const inter = Inter({
     subsets: ['latin'],
     weight: ['400', '500', '600'],
     variable: '--font-body',
});
const jetbrainsMono = JetBrains_Mono({
     subsets: ['latin'],
     weight: ['400', '500', '600'],
     variable: '--font-mono',
});

export default function SignUpPage() {
     const [formData, setFormData] = useState({
          name: '',
          photoUrl: '',
          email: '',
          password: '',
     });
     const [isSubmitting, setIsSubmitting] = useState(false);
     const [isGoogleLoading, setIsGoogleLoading] = useState(false);

     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value } = e.target;
          setFormData((prev) => ({ ...prev, [name]: value }));
     };

     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          setIsSubmitting(true);

          try {
               console.log('Form Submitted Data:', formData);
               // await authClient.signUp.email({
               //   email: formData.email,
               //   password: formData.password,
               //   name: formData.name,
               //   image: formData.photoUrl,
               // });
          } catch (error) {
               console.error('Sign up error:', error);
          } finally {
               setIsSubmitting(false);
          }
     };

     const handleGoogleSignUp = async () => {
          setIsGoogleLoading(true);
          try {
               // BetterAuth Social Login Integration:
               // await authClient.signIn.social({
               //   provider: 'google',
               //   callbackURL: '/dashboard',
               // });
               console.log('Google login initiated');
          } catch (error) {
               console.error('Google sign up error:', error);
          } finally {
               setIsGoogleLoading(false);
          }
     };

     return (
          <main
               className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0e27] font-[family-name:var(--font-body)] text-white px-5 py-12 selection:bg-sky-500/30 selection:text-sky-200`}
          >
               {/* Background Grid Accent */}
               <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
                    aria-hidden="true"
               />

               {/* Ambient Glow Orbs */}
               <div className="pointer-events-none absolute -top-24 right-[-80px] h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px]" />
               <div className="pointer-events-none absolute top-[350px] -left-24 h-[460px] w-[460px] rounded-full bg-indigo-600/15 blur-[130px]" />

               {/* Curved Route Lines */}
               <svg
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                    viewBox="0 0 1240 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
               >
                    <path
                         d="M -50 220 C 300 160, 500 300, 900 160 S 1200 100, 1300 140"
                         stroke="url(#g1)"
                         strokeWidth="1.4"
                         fill="none"
                    />
                    <path
                         d="M -50 800 C 300 740, 500 880, 900 740 S 1200 680, 1300 720"
                         stroke="url(#g2)"
                         strokeWidth="1.4"
                         fill="none"
                    />
                    <defs>
                         <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                         </linearGradient>
                         <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0" />
                              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                         </linearGradient>
                    </defs>
               </svg>

               {/* Form Container */}
               <div className="relative z-10 w-full max-w-2xl">
                    {/* Card */}
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-7 sm:p-8 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                         <div className="text-center mb-8">
                              <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                                   Create your{' '}
                                   <span className="bg-gradient-to-l from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                        account
                                   </span>
                              </h1>
                              <p className="mt-2 text-sm text-[#a3aed9]">
                                   Join LineLens and start tracking live transit ETAs.
                              </p>
                         </div>

                         <form onSubmit={handleSubmit} className="space-y-4">
                              {/* Full Name */}
                              <div>
                                   <label
                                        htmlFor="name"
                                        className="block mb-1.5 font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#a3aed9]"
                                   >
                                        FULL NAME
                                   </label>
                                   <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="MD. Jahidul Islam"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#5c658a] outline-none transition-all focus:border-sky-400/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-sky-400/50"
                                   />
                              </div>

                              {/* Photo Url */}
                              <div>
                                   <label
                                        htmlFor="photoUrl"
                                        className="block mb-1.5 font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#a3aed9]"
                                   >
                                        PHOTO URL
                                   </label>
                                   <input
                                        type="text"
                                        id="photoUrl"
                                        name="photoUrl"
                                        required
                                        value={formData.photoUrl}
                                        onChange={handleChange}
                                        placeholder="https://example.com/photo.jpg"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#5c658a] outline-none transition-all focus:border-sky-400/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-sky-400/50"
                                   />
                              </div>

                              {/* Email */}
                              <div>
                                   <label
                                        htmlFor="email"
                                        className="block mb-1.5 font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#a3aed9]"
                                   >
                                        EMAIL ADDRESS
                                   </label>
                                   <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="name@example.com"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#5c658a] outline-none transition-all focus:border-sky-400/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-sky-400/50"
                                   />
                              </div>

                              {/* Password */}
                              <div>
                                   <label
                                        htmlFor="password"
                                        className="block mb-1.5 font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#a3aed9]"
                                   >
                                        PASSWORD
                                   </label>
                                   <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#5c658a] outline-none transition-all focus:border-sky-400/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-sky-400/50"
                                   />
                              </div>

                              {/* Submit Button */}
                              <button
                                   type="submit"
                                   disabled={isSubmitting || isGoogleLoading}
                                   className="mt-2 w-full rounded-xl bg-gradient-to-l from-blue-600 to-indigo-600 py-3 font-[family-name:var(--font-display)] text-sm font-semibold text-white shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all hover:opacity-95 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)] disabled:opacity-50"
                              >
                                   {isSubmitting ? 'Creating account...' : 'Create Account'}
                              </button>
                         </form>
                         
                         {/* Divider */}
                         <div className="relative my-6 flex items-center justify-center">
                              <div className="w-full border-t border-white/10" />
                              <span className="absolute bg-[#0c102b] px-3 font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-[#7c85ab] uppercase">
                                   Or continue with email
                              </span>
                         </div>

                         {/* Google Sign In Button */}
                         <button
                              type="button"
                              onClick={handleGoogleSignUp}
                              disabled={isGoogleLoading || isSubmitting}
                              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/20 focus:outline-none focus:ring-1 focus:ring-sky-400/50 disabled:opacity-50"
                         >
                              <svg className="h-5 w-5" viewBox="0 0 24 24">
                                   <path
                                        fill="#EA4335"
                                        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.8 5 12 5z"
                                   />
                                   <path
                                        fill="#4285F4"
                                        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                                   />
                                   <path
                                        fill="#FBBC05"
                                        d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.3C.6 9.3 0 11.6 0 14s.6 4.7 1.6 6.7l3.7-2.9z"
                                   />
                                   <path
                                        fill="#34A853"
                                        d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.2 0-5.8-2.3-6.7-5.3L1.6 16C3.5 19.8 7.4 23 12 23z"
                                   />
                              </svg>
                              {isGoogleLoading ? 'Connecting...' : 'Continue with Google'}
                         </button>

                         

                         {/* Login Redirection */}
                         <div className="mt-6 text-center text-xs text-[#7c85ab]">
                              Already have an account?{' '}
                              <Link
                                   href="/login"
                                   className="font-medium text-sky-400 transition-colors hover:text-sky-300 underline underline-offset-4"
                              >
                                   Sign in
                              </Link>
                         </div>
                    </div>
               </div>
          </main>
     );
}