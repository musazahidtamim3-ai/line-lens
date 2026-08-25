import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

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

const STEPS = [
     {
          id: '01',
          title: 'Search',
          description: "Find where you're going.",
     },
     {
          id: '02',
          title: 'Check',
          description: 'See current crowd & estimated wait.',
     },
     {
          id: '03',
          title: 'Go',
          description: 'Choose the best time and avoid unnecessary waiting.',
     },
];

export default function Works() {
     return (
          <section
               className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} relative overflow-hidden font-[family-name:var(--font-body)] `}
          >
              

               <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                    {/* heading */}
                    <div className="mb-16 text-center">
                         <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.14em] text-sky-400">
                              ⚡ HOW IT WORKS
                         </div>
                         <h2 className="font-[family-name:var(--font-display)] text-5xl font-bold leading-tight sm:text-[42px]">
                              How{' '}
                              <span className="bg-linear-to-l from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                   LineLens
                              </span>{' '}
                              Works
                         </h2>
                    </div>

                    {/* steps */}
                    <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
                         {/* connecting line — desktop only */}
                         <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-[linear-gradient(90deg,transparent_0%,#3b82f6_15%,#38bdf8_50%,#6366f1_85%,transparent_100%)] opacity-40 md:block" />

                         {STEPS.map((step) => (
                              <div key={step.id} className="relative flex flex-col items-center text-center md:items-start md:text-left">
                                   <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#10163f] font-[family-name:var(--font-mono)] text-lg font-semibold text-transparent">
                                        <span className="bg-[linear-gradient(135deg,#3b82f6_0%,#6366f1_100%)] bg-clip-text">{step.id}</span>
                                   </div>
                                   <h3 className="mb-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                                        {step.title}
                                   </h3>
                                   <p className="max-w-[240px] text-[15px] leading-relaxed text-[#a3aed9]">{step.description}</p>
                              </div>
                         ))}
                    </div>
               </div>
          </section>
     );
}