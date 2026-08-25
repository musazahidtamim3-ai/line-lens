import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import Image from 'next/image';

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



export default function LineLensHero() {
     return (
          <section
               className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}   font-[family-name:var(--font-body)] `}
          >
               {/* ambient glow orbs */}
               

               <div className="relative z-10 mx-auto max-w-7xl sm:px-8">
                    <div className="grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
                         {/* copy */}
                         <div>
                              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.14em] text-sky-400">
                                   <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                   LIVE ARRIVAL INTELLIGENCE
                              </div>

                              <h1 className="font-[family-name:var(--font-display)] text-5xl font-bold leading-tight">
                                   Know exactly
                                   <br />
                                   when you&apos;ll{' '}
                                   <span className="bg-linear-to-l from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                        get there.
                                   </span>
                              </h1>

                              <p className="py-5 max-w-xl text-[17px] leading-relaxed text-[#a3aed9]">
                                   LineLens follows the real position of every line you depend on and turns it into
                                   one honest number the minute your destination actually arrives, not the
                                   schedule&apos;s best guess.
                              </p>

                              <div className="mb-10 flex flex-wrap items-center gap-4">
                                   <a
                                        href="#"
                                        className="rounded-[10px] bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(37,99,235,0.35)] transition-all hover:-translate-y-0.5"
                                   >
                                        Track your first line
                                   </a>
                                   <a
                                        href="#"
                                        className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 px-[22px] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/5"
                                   >
                                        Watch it update ▸
                                   </a>
                              </div>
                         </div>

                         {/* real photo with brand-gradient overlay */}
                         <div className="relative overflow-hidden rounded-[20px]">
                              <Image
                                   src="https://plus.unsplash.com/premium_photo-1723651354432-7796fb4ecebc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGxvY2F0aW9ufGVufDB8fDB8fHww"
                                   alt="Illustration of a person looking at a phone with a transit app"
                                   width={600}
                                   height={600}
                                   className="relative z-10 h-80 w-full rounded-[20px] object-cover"
                              />

                              <div className="pointer-events-none absolute inset-0 z-20 rounded-[20px] bg-linear-to-tr from-blue-600 to-indigo-600 opacity-20" />
                         </div>
                    </div>
               </div>
          </section>
     );
}