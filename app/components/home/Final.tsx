'use client';

import Link from 'next/link';
import { ArrowRight} from 'lucide-react';

export default function FinalCTA() {
     return (
          <section className="relative overflow-hidden py-20 px-5">

               <div className="relative z-10 mx-auto max-w-7xl px-7">
                    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-linear-to-b from-white/[0.08] to-white/[0.02] p-8 sm:p-14 backdrop-blur-xl ">    

                         {/* SVG Map Path Graphics */}
                         <svg
                              className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                              viewBox="0 0 800 400"
                              fill="none"
                              aria-hidden="true"
                         >
                              <path
                                   d="M100 200 C 200 100, 400 300, 700 150"
                                   stroke="url(#cta-grid)"
                                   strokeWidth="2"
                                   strokeDasharray="6 6"
                              />
                              <circle cx="200" cy="150" r="4" fill="#38bdf8" />
                              <circle cx="450" cy="250" r="4" fill="#818cf8" />
                              <circle cx="650" cy="165" r="4" fill="#3b82f6" />
                              <defs>
                                   <linearGradient id="cta-grid" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#38bdf8" />
                                        <stop offset="100%" stopColor="#818cf8" />
                                   </linearGradient>
                              </defs>
                         </svg>

                         {/* Main Content */}
                         <div className="relative z-10 text-center">
                              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white">
                                   Don't waste your time. 
                                   <span className=" mt-2 bg-linear-to-r from-blue-400  to-indigo-400 bg-clip-text text-transparent">
                                         Check before you go.
                                   </span>
                              </h2>

                              <p className="mt-4 text-sm sm:text-base text-[#a3aed9] max-w-lg mx-auto">
                                   Get real-time crowd insights, queue estimates, and live transit reports before stepping out.
                              </p>

                              {/* CTA Button Action */}
                              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                                   <Link
                                        href="/explore"
                                        className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-[family-name:var(--font-display)] text-base font-semibold text-white shadow-[0_0_30px_rgba(56,189,248,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] focus:outline-none focus:ring-2 focus:ring-sky-400/50"
                                   >
                                        <span>Explore Live Places</span>
                                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                                   </Link>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
}