'use client';

import { Clock, Users, ShieldCheck } from 'lucide-react';

export default function WhyTrustLineLens() {
     const trustFeatures = [
          {
               icon: Clock,
               title: 'Fresh Data',
               description: 'Old reports automatically become less relevant.',
               color: 'text-sky-400',
               bgGlow: 'from-sky-500/10 to-transparent',
          },
          {
               icon: Users,
               title: 'Community Reports',
               description: 'Information comes from people actually visiting the place.',
               color: 'text-blue-400',
               bgGlow: 'from-blue-500/10 to-transparent',
          },
          {
               icon: ShieldCheck,
               title: 'Trusted Contributors',
               description: 'Reliable reporters build reputation over time.',
               color: 'text-indigo-400',
               bgGlow: 'from-indigo-500/10 to-transparent',
          },
     ];

     return (
          <section className="relative overflow-hidden py-16 px-5">
               <div className="mx-auto max-w-7xl px-7">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                         <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3.5 py-1 text-xs font-mono text-sky-300 mb-3">
                              <span>🛡️</span> REAL-TIME VERIFICATION
                         </div>
                         <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                              Why Trust{' '}
                              <span className="bg-linear-to-l from-blue-400 to-sky-400 bg-clip-text text-transparent">
                                   LineLens?
                              </span>
                         </h2>
                         <p className="mt-3 text-sm sm:text-base text-[#a3aed9] max-w-xl mx-auto">
                              Accurate crowd insight driven by algorithm-weighted community feedback and real-time freshness validation.
                         </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                         {trustFeatures.map((feature, idx) => {
                              const Icon = feature.icon;
                              return (
                                   <div
                                        key={idx}
                                        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_10px_30px_-10px_rgba(56,189,248,0.25)]"
                                   >
                                        {/* Internal Card Gradient */}
                                        <div
                                             className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${feature.bgGlow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                                        />

                                        <div className="relative z-10 flex flex-col items-start">
                                             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner">
                                                  <Icon className={`h-6 w-6 ${feature.color}`} />
                                             </div>
                                             <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-wide text-white">
                                                  {feature.title}
                                             </h3>
                                             <p className="mt-2 text-sm leading-relaxed text-[#a3aed9]">
                                                  {feature.description}
                                             </p>
                                        </div>
                                   </div>
                              );
                         })}
                    </div>
               </div>
          </section>
     );
}