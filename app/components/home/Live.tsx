'use client';

import Link from 'next/link';
import { MapPin, Map, ArrowRight, Clock, ShieldCheck } from 'lucide-react';

interface PlaceCard {
     id: string;
     name: string;
     status: 'low' | 'medium' | 'high';
     statusText: string;
     waitTime: string;
     updatedAgo: string;
     verifiedCount: number;
}

export default function LiveNowSection() {
     const places: PlaceCard[] = [
          {
               id: 'feni-sadar-hospital',
               name: 'Feni Sadar Hospital',
               status: 'medium',
               statusText: 'Medium Crowd',
               waitTime: '35–45 min wait',
               updatedAgo: '3 min ago',
               verifiedCount: 12,
          },
          {
               id: 'grand-trunk-bus-terminal',
               name: 'Grand Trunk Bus Terminal',
               status: 'high',
               statusText: 'Heavy Crowd',
               waitTime: '50–65 min wait',
               updatedAgo: '1 min ago',
               verifiedCount: 28,
          },
          {
               id: 'feni-railway-station',
               name: 'Feni Railway Station',
               status: 'low',
               statusText: 'Low Crowd',
               waitTime: '5–10 min wait',
               updatedAgo: '7 min ago',
               verifiedCount: 9,
          },
          {
               id: 'ssk-road-passport-office',
               name: 'SSK Road Passport Office',
               status: 'high',
               statusText: 'Heavy Crowd',
               waitTime: '60+ min wait',
               updatedAgo: '2 min ago',
               verifiedCount: 34,
          },
     ];

     const getStatusStyles = (status: PlaceCard['status']) => {
          switch (status) {
               case 'low':
                    return {
                         badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                         dotBg: 'bg-emerald-400',
                         indicator: '🟢',
                    };
               case 'medium':
                    return {
                         badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
                         dotBg: 'bg-amber-400',
                         indicator: '🟡',
                    };
               case 'high':
                    return {
                         badgeBg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
                         dotBg: 'bg-rose-500',
                         indicator: '🔴',
                    };
          }
     };

     return (
          <section className="relative overflow-hidden py-16 px-5">

               <div className="relative z-10 mx-auto max-w-7xl px-7">
                    {/* Top Location Bar */}
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                         <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400/10 border border-sky-400/20 text-sky-400">
                                   <MapPin className="h-4 w-4" />
                              </div>
                              <span className="font-[family-name:var(--font-mono)] text-sm font-semibold tracking-wide text-white">
                                   📍 Near Feni
                              </span>
                              <span className="relative flex h-2 w-2 ml-1">
                                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                                   <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"></span>
                              </span>
                         </div>

                         <Link
                              href="/map"
                              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-sky-400 hover:text-sky-300 transition-colors group"
                         >
                              <Map className="h-4 w-4 transition-transform group-hover:scale-110" />
                              <span>View on Map →</span>
                         </Link>
                    </div>

                    {/* Main Section Header */}
                    <div className="mb-10 text-center sm:text-left">
                         <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1 text-xs font-mono text-rose-300 mb-3">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                              LIVE TRAFFIC STREAM
                         </div>
                         <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl text-white">
                              What&apos;s happening right now?
                         </h2>
                         <p className="mt-2 text-sm sm:text-base text-[#a3aed9] max-w-xl">
                              See the latest crowd updates around you reported by real visitors.
                         </p>
                    </div>

                    {/* Live Grid Cards */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                         {places.map((place) => {
                              const statusStyle = getStatusStyles(place.status);

                              return (
                                   <div
                                        key={place.id}
                                        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_12px_30px_-10px_rgba(56,189,248,0.2)]"
                                   >
                                        {/* Status Indicator Bar */}
                                        <div>
                                             <div className="flex items-center justify-between gap-2 mb-3">
                                                  
                                                  <span
                                                       className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyle.badgeBg}`}
                                                  >
                                                       <span className="text-xs">{statusStyle.indicator}</span>
                                                       <span>{place.statusText}</span>
                                                  </span>
                                             </div>

                                             {/* Place Name */}
                                             <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1">
                                                  {place.name}

                                             </h3>

                                             {/* Wait Time Display */}
                                             <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-center">
                                                  <span className="text-xs font-mono text-[#a3aed9] block mb-0.5">Estimated Delay</span>
                                                  <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white tracking-wide">
                                                       {place.waitTime}
                                                  </span>
                                             </div>
                                        </div>

                                        {/* Footer Metadata & CTA */}
                                        <div className="mt-5 border-t border-white/5 pt-3">
                                             <div className="flex items-center justify-between text-[11px] text-[#7c85ab] font-mono mb-3">
                                                  <div className="flex items-center gap-1">
                                                       <Clock className="h-3 w-3 text-sky-400" />
                                                       <span>Updated {place.updatedAgo}</span>
                                                  </div>
                                                  <div className="flex items-center gap-1 text-emerald-400">
                                                       <ShieldCheck className="h-3 w-3" />
                                                       <span>{place.verifiedCount} votes</span>
                                                  </div>
                                             </div>

                                             <Link
                                                  href={`/place/${place.id}`}
                                                  className="flex items-center justify-between w-full rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-sky-500/20 hover:text-sky-300"
                                             >
                                                  <span>View details</span>
                                                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                             </Link>
                                        </div>
                                   </div>
                              );
                         })}
                    </div>
               </div>
          </section>
     );
}