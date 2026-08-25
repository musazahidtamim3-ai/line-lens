'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
     MapPin,
     Building2,
     Stethoscope,
     FlaskConical,
     Landmark,
     ArrowRight,
     Navigation,
     Clock,
     ExternalLink,
} from 'lucide-react';

interface MapMarker {
     id: string;
     name: string;
     category: string;
     categoryId: 'hospitals' | 'diagnostic' | 'banks' | 'govt';
     status: 'low' | 'medium' | 'high';
     statusText: string;
     waitTime: string;
     updatedAgo: string;
     top: string; // Percentage for mock map positioning
     left: string;
}

export default function ExploreAroundYouSection() {
     const [activeCategory, setActiveCategory] = useState<string>('all');
     const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);

     const categories = [
          { id: 'all', label: 'All Places', icon: Building2 },
          { id: 'hospitals', label: 'Hospitals', icon: Stethoscope },
          { id: 'diagnostic', label: 'Diagnostic', icon: FlaskConical },
          { id: 'banks', label: 'Banks', icon: Landmark },
          { id: 'govt', label: 'Govt Offices', icon: Building2 },
     ];

     const mapMarkers: MapMarker[] = [
          {
               id: 'sonali-bank',
               name: 'Sonali Bank Main Branch',
               category: 'Banks',
               categoryId: 'banks',
               status: 'high',
               statusText: 'High crowd',
               waitTime: '60+ min',
               updatedAgo: '2 min ago',
               top: '42%',
               left: '58%',
          },
          {
               id: 'feni-heart-center',
               name: 'Feni Heart Diagnostic Center',
               category: 'Diagnostic',
               categoryId: 'diagnostic',
               status: 'medium',
               statusText: 'Medium crowd',
               waitTime: '20-30 min',
               updatedAgo: '5 min ago',
               top: '28%',
               left: '35%',
          },
          {
               id: 'central-hospital',
               name: 'Central Hospital Feni',
               category: 'Hospitals',
               categoryId: 'hospitals',
               status: 'low',
               statusText: 'Low crowd',
               waitTime: '5 min',
               updatedAgo: '1 min ago',
               top: '65%',
               left: '25%',
          },
          {
               id: 'dc-office-feni',
               name: 'DC Office & Passport Cell',
               category: 'Govt Offices',
               categoryId: 'govt',
               status: 'high',
               statusText: 'High crowd',
               waitTime: '45-60 min',
               updatedAgo: '8 min ago',
               top: '72%',
               left: '70%',
          },
          {
               id: 'city-bank-ssk',
               name: 'City Bank SSK Branch',
               category: 'Banks',
               categoryId: 'banks',
               status: 'low',
               statusText: 'Low crowd',
               waitTime: '10 min',
               updatedAgo: '12 min ago',
               top: '30%',
               left: '78%',
          },
     ];

     const filteredMarkers =
          activeCategory === 'all'
               ? mapMarkers
               : mapMarkers.filter((m) => m.categoryId === activeCategory);

     const getMarkerColor = (status: MapMarker['status']) => {
          switch (status) {
               case 'low':
                    return {
                         bg: 'bg-emerald-500',
                         ring: 'ring-emerald-400/40',
                         badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                         dot: '🟢',
                    };
               case 'medium':
                    return {
                         bg: 'bg-amber-500',
                         ring: 'ring-amber-400/40',
                         badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
                         dot: '🟡',
                    };
               case 'high':
                    return {
                         bg: 'bg-rose-500',
                         ring: 'ring-rose-400/40',
                         badgeBg: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
                         dot: '🔴',
                    };
          }
     };

     return (
          <section className="relative overflow-hidden py-16 px-5">
               <div className="relative z-10 mx-auto max-w-7xl px-7">
                    {/* Section Header */}
                    <div className="mb-10 text-center sm:text-left">
                         <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-mono text-sky-300 mb-3">
                              <Navigation className="h-3.5 w-3.5" />
                              <span>INTERACTIVE MAP DISCOVERY</span>
                         </div>
                         <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                              Explore Around You
                         </h2>
                         <p className="mt-2 text-sm sm:text-base text-[#a3aed9]">
                              Select a category to filter nearby places or tap pins on the live map.
                         </p>
                    </div>

                    {/* Main Grid: Left Sidebar Categories & Right Interactive Map */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                         {/* Left Column: Category Navigation Panel */}
                         <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 backdrop-blur-md">
                              <div>
                                   <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-4">
                                        Nearby Places
                                   </h3>

                                   <div className="flex flex-col gap-2.5">
                                        {categories.map((cat) => {
                                             const Icon = cat.icon;
                                             const isActive = activeCategory === cat.id;

                                             return (
                                                  <button
                                                       key={cat.id}
                                                       onClick={() => {
                                                            setActiveCategory(cat.id);
                                                            setSelectedMarker(null);
                                                       }}
                                                       className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${isActive
                                                                 ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-sky-500/20'
                                                                 : 'bg-white/5 text-[#a3aed9] hover:bg-white/10 hover:text-white'
                                                            }`}
                                                  >
                                                       <div className="flex items-center gap-3">
                                                            <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-sky-400'}`} />
                                                            <span>{cat.label}</span>
                                                       </div>
                                                       <span className="text-xs font-mono opacity-60">
                                                            {cat.id === 'all'
                                                                 ? mapMarkers.length
                                                                 : mapMarkers.filter((m) => m.categoryId === cat.id).length}
                                                       </span>
                                                  </button>
                                             );
                                        })}
                                   </div>
                              </div>

                              {/* Bottom Quick Stats */}
                              <div className="mt-6 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-xs font-mono text-[#7c85ab]">
                                   <div className="flex justify-between items-center mb-1">
                                        <span>Active Radius:</span>
                                        <span className="text-sky-400">5.0 km</span>
                                   </div>
                                   <div className="flex justify-between items-center">
                                        <span>Live Hotspots:</span>
                                        <span className="text-emerald-400">14 Active Places</span>
                                   </div>
                              </div>
                         </div>

                         {/* Right Column: Dynamic Interactive Mock Map */}
                         <div className="relative lg:col-span-8 min-h-[420px] rounded-3xl border border-white/10 bg-[#070a1c] overflow-hidden p-4 shadow-2xl flex flex-col justify-between">
                              {/* Map Decorative Grid / Vector Layout */}
                              <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
                              <svg
                                   className="pointer-events-none absolute inset-0 h-full w-full opacity-10 stroke-sky-400/50"
                                   fill="none"
                              >
                                   <path d="M 50 100 Q 200 150 400 80 T 800 300" strokeWidth="2" fill="none" />
                                   <path d="M 120 350 Q 300 200 650 380" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                              </svg>

                              {/* Map Top Left HUD Badge */}
                              <div className="relative z-10 flex items-center justify-between">
                                   <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-mono text-slate-300 backdrop-blur-md">
                                        <MapPin className="h-3.5 w-3.5 text-sky-400" />
                                        <span>Feni Sadar Area Map</span>
                                   </div>
                              </div>

                              {/* Interactive Pins Floating on Map Canvas */}
                              <div className="absolute inset-0 z-10">
                                   {filteredMarkers.map((marker) => {
                                        const color = getMarkerColor(marker.status);
                                        const isSelected = selectedMarker?.id === marker.id;

                                        return (
                                             <div
                                                  key={marker.id}
                                                  style={{ top: marker.top, left: marker.left }}
                                                  className="absolute -translate-x-1/2 -translate-y-1/2"
                                             >
                                                  <button
                                                       onClick={() => setSelectedMarker(marker)}
                                                       aria-label={marker.name}
                                                       className={`group relative flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${color.bg
                                                            } ${isSelected ? 'scale-125 ring-4 ring-sky-300 z-30' : 'hover:scale-110'}`}
                                                  >
                                                       <span className="absolute -inset-1 rounded-full animate-ping opacity-30 bg-white" />
                                                       <span className="text-xs font-bold text-black select-none">
                                                            {color.dot}
                                                       </span>
                                                  </button>
                                             </div>
                                        );
                                   })}
                              </div>

                              {/* Interactive Popup Modal Card on Pin Click */}
                              {selectedMarker && (
                                   <div className="relative z-20 self-center sm:self-end max-w-xs w-full rounded-2xl border border-white/20 bg-[#0d1335]/95 p-4 backdrop-blur-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                                        <div className="flex justify-between items-start gap-2 mb-2">
                                             <span className="text-[11px] font-mono text-sky-400">{selectedMarker.category}</span>
                                             <button
                                                  onClick={() => setSelectedMarker(null)}
                                                  className="text-xs font-mono text-[#7c85ab] hover:text-white"
                                             >
                                                  ✕
                                             </button>
                                        </div>

                                        <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-white leading-tight">
                                             {selectedMarker.name}
                                        </h4>

                                        <div className="my-3 flex items-center justify-between text-xs">
                                             <span
                                                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-semibold ${getMarkerColor(selectedMarker.status).badgeBg
                                                       }`}
                                             >
                                                  <span>{getMarkerColor(selectedMarker.status).dot}</span>
                                                  <span>{selectedMarker.statusText}</span>
                                             </span>

                                             <span className="font-mono text-white font-bold">{selectedMarker.waitTime}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-[11px] font-mono text-[#7c85ab] mb-3">
                                             <div className="flex items-center gap-1">
                                                  <Clock className="h-3 w-3 text-sky-400" />
                                                  <span>{selectedMarker.updatedAgo}</span>
                                             </div>
                                        </div>

                                        <Link
                                             href={`/place/${selectedMarker.id}`}
                                             className="flex items-center justify-between w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-2 text-xs font-semibold text-white transition-all hover:opacity-90"
                                        >
                                             <span>View status</span>
                                             <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>
                                   </div>
                              )}

                              {/* Map Footer Info Bar */}
                              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#7c85ab]">
                                   <span>Click pins for live delay detail</span>
                                   <div className="flex gap-3">
                                        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Low</span>
                                        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Med</span>
                                        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> High</span>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
}