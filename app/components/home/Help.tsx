'use client';

import Link from 'next/link';
import { PlusCircle, Clock, Zap } from 'lucide-react';

export default function HelpCommunitySection() {
     return (
          <section className="relative overflow-hidden py-16 px-5">

               <div className="relative z-10 mx-auto max-w-7xl px-7">
                    <div className="rounded-3xl border border-white/15 bg-linear-to-b from-white/[0.08] to-white/[0.02] p-8 sm:p-12 backdrop-blur-xl text-center">

                         {/* Top Pill Badge */}
                         <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-indigo-400/10 px-4 py-1 text-xs font-mono text-blue-300 mb-6">
                              <Zap className="h-3.5 w-3.5" />
                              <span>COMMUNITY POWERED</span>
                         </div>

                         {/* Heading */}
                         <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl text-white">
                              You know what&apos;s happening. 
                              <span className="mt-1 bg-linear-to-l from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                   Share it.
                              </span>
                         </h2>

                         {/* Main Action Button */}
                         <div className="mt-8">
                              <Link
                                   href="/report"
                                   className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(56,189,248,0.5)] focus:outline-none focus:ring-2 focus:ring-sky-400/50"
                              >
                                   <PlusCircle className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
                                   <span>Report Current Crowd</span>
                              </Link>
                         </div>

                         {/* Subtext Explanation */}
                         <div className="mt-5 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#a3aed9]">
                              <Clock className="h-4 w-4 text-sky-400" />
                              <span>It takes less than 10 seconds to help someone avoid a long wait.</span>
                         </div>

                         {/* Community Loop Micro Steps */}
                         <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-8 text-xs font-mono text-[#7c85ab]">
                              <div className="flex flex-col items-center">
                                   <span className="text-white font-semibold">1. Visit</span>
                                   <span className="text-[11px] mt-0.5">Check location</span>
                              </div>
                              <div className="flex flex-col items-center">
                                   <span className="text-sky-400 font-semibold">2. Report</span>
                                   <span className="text-[11px] mt-0.5">Quick 1-tap update</span>
                              </div>
                              <div className="flex flex-col items-center">
                                   <span className="text-indigo-400 font-semibold">3. Benefit</span>
                                   <span className="text-[11px] mt-0.5">Save others time</span>
                              </div>
                              <div className="flex flex-col items-center">
                                   <span className="text-emerald-400 font-semibold">4. Grow</span>
                                   <span className="text-[11px] mt-0.5">Build trust score</span>
                              </div>
                         </div>

                    </div>
               </div>
          </section>
     );
}