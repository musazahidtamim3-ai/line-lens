'use client';

import { useState } from 'react';
import { TrendingUp, Clock, Calendar, CheckCircle2, Sparkles } from 'lucide-react';

interface HourlyData {
     hour: string;
     level: number; // 1: Low, 2: Medium, 3: High
     label: 'Low' | 'Medium' | 'High';
}

export default function CrowdTrendsSection() {
     const [selectedDay, setSelectedDay] = useState<'today' | 'tomorrow'>('today');

     const hourlyTrends: HourlyData[] = [
          { hour: '9 AM', level: 2, label: 'Medium' },
          { hour: '10 AM', level: 3, label: 'High' },
          { hour: '11 AM', level: 3, label: 'High' },
          { hour: '12 PM', level: 2, label: 'Medium' },
          { hour: '1 PM', level: 2, label: 'Medium' },
          { hour: '2 PM', level: 1, label: 'Low' },
          { hour: '3 PM', level: 1, label: 'Low' },
          { hour: '4 PM', level: 2, label: 'Medium' },
     ];

     const getBarColor = (level: number) => {
          switch (level) {
               case 1:
                    return 'bg-gradient-to-t from-emerald-500/80 to-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.4)]';
               case 2:
                    return 'bg-gradient-to-t from-amber-500/80 to-amber-400 hover:shadow-[0_0_15px_rgba(251,191,36,0.4)]';
               case 3:
                    return 'bg-gradient-to-t from-rose-500/80 to-rose-400 hover:shadow-[0_0_15px_rgba(248,113,113,0.4)]';
               default:
                    return 'bg-sky-500';
          }
     };

     return (
          <section className="relative overflow-hidden py-16 px-5">

               <div className="relative z-10 mx-auto max-w-7xl px-7">
                    {/* Section Header */}
                    <div className="mb-12 text-center">
                         <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3.5 py-1 text-xs font-mono text-indigo-300 mb-3">
                              <TrendingUp className="h-3.5 w-3.5" />
                              <span>PREDICTIVE CROWD ANALYTICS</span>
                         </div>
                         <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl text-white">
                              Know the best time to go.
                         </h2>
                         <p className="mt-2 text-sm sm:text-base text-[#a3aed9] max-w-lg mx-auto">
                              Plan ahead with historic visit patterns and AI-powered crowd forecasting.
                         </p>
                    </div>

                    {/* Graph & Insight Container Card */}
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 sm:p-10 backdrop-blur-md shadow-2xl">
                         {/* Card Top Control Bar */}
                         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                              <div>
                                   <span className="text-xs font-mono text-sky-400">Sample Analytics</span>
                                   <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                                        Feni Sadar Hospital — Outdoor OPD
                                   </h3>
                              </div>

                              {/* Day Switcher Tabs */}
                              <div className="flex items-center rounded-xl border border-white/10 bg-black/30 p-1 text-xs font-mono">
                                   <button
                                        onClick={() => setSelectedDay('today')}
                                        className={`rounded-lg px-3 py-1.5 transition-all ${selectedDay === 'today'
                                                  ? 'bg-sky-500 text-white font-bold shadow-md'
                                                  : 'text-[#7c85ab] hover:text-white'
                                             }`}
                                   >
                                        Today
                                   </button>
                                   <button
                                        onClick={() => setSelectedDay('tomorrow')}
                                        className={`rounded-lg px-3 py-1.5 transition-all ${selectedDay === 'tomorrow'
                                                  ? 'bg-sky-500 text-white font-bold shadow-md'
                                                  : 'text-[#7c85ab] hover:text-white'
                                             }`}
                                   >
                                        Tomorrow
                                   </button>
                              </div>
                         </div>

                         {/* Crowd Level Histogram Graph */}
                         <div className="relative pt-4">
                              {/* Y-Axis Guidelines & Labels */}
                              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 text-[11px] font-mono text-[#7c85ab]">
                                   <div className="flex items-center gap-2 border-b border-white/5 pb-1">
                                        <span className="w-12 text-rose-400">High</span>
                                   </div>
                                   <div className="flex items-center gap-2 border-b border-white/5 pb-1">
                                        <span className="w-12 text-amber-400">Medium</span>
                                   </div>
                                   <div className="flex items-center gap-2 border-b border-white/5 pb-1">
                                        <span className="w-12 text-emerald-400">Low</span>
                                   </div>
                              </div>

                              {/* Bars Canvas Grid */}
                              <div className="ml-14 flex items-end justify-between gap-2 sm:gap-4 h-56 pb-8 pt-4">
                                   {hourlyTrends.map((item, idx) => {
                                        // Height calculation: Low=33%, Medium=66%, High=100%
                                        const heightPercent = item.level === 3 ? '100%' : item.level === 2 ? '65%' : '35%';

                                        return (
                                             <div
                                                  key={idx}
                                                  className="group relative flex flex-1 flex-col items-center h-full justify-end"
                                             >
                                                  {/* Hover Tooltip */}
                                                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none rounded-lg bg-black/80 border border-white/10 px-2.5 py-1 text-[10px] font-mono text-white whitespace-nowrap z-20 shadow-lg">
                                                       {item.hour}: <span className="font-bold">{item.label} Crowd</span>
                                                  </div>

                                                  {/* Bar graphic */}
                                                  <div
                                                       style={{ height: heightPercent }}
                                                       className={`w-full max-w-[36px] rounded-t-lg transition-all duration-300 ${getBarColor(
                                                            item.level
                                                       )}`}
                                                  />

                                                  {/* X-Axis Hour Label */}
                                                  <span className="absolute -bottom-6 text-[11px] font-mono text-[#7c85ab] group-hover:text-white transition-colors">
                                                       {item.hour.replace(' ', '')}
                                                  </span>
                                             </div>
                                        );
                                   })}
                              </div>
                         </div>

                         {/* Key Takeaway / Recommendation Callout */}
                         <div className="mt-10 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4 sm:p-5 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                                        <Sparkles className="h-5 w-5" />
                                   </div>
                                   <div>
                                        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                                             Smart Timing Recommendation
                                        </span>
                                        <p className="text-sm font-semibold text-white mt-0.5">
                                             Usually least crowded around <span className="text-emerald-300 underline underline-offset-4">2:00–3:00 PM</span>
                                        </p>
                                   </div>
                              </div>

                              <div className="flex items-center gap-2 text-xs font-mono text-[#7c85ab] bg-white/5 px-3 py-1.5 rounded-lg shrink-0">
                                   <Clock className="h-3.5 w-3.5 text-sky-400" />
                                   <span>Saves ~40 min wait</span>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
}