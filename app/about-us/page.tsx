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

const STATS = [
     { num: '2.3M', label: 'lines tracked today' },
     { num: '98.4%', label: 'ETA accuracy' },
     { num: '40+', label: 'cities live' },
];

const DEVELOPER = {
     name: 'MD. Jahidul Islam',
     role: 'Founder & Developer',
     photo: '/developer-jahid.jpeg',
     bio: 'Building LineLens to make waiting for the next line a thing of the past — one accurate ETA at a time. Focused on frontend engineering, real-time systems, and clean, usable design.',
     email: 'mailto:you@example.com',
     links: [
          {
               label: 'GitHub',
               href: 'https://github.com',
               path: 'M12 2C6.48 2 2 6.58 2 12.25C2 16.78 4.87 20.6 8.84 21.95C9.34 22.04 9.52 21.72 9.52 21.45C9.52 21.2 9.51 20.36 9.51 19.47C7 20 6.48 18.34 6.48 18.34C6.08 17.28 5.5 17 5.5 17C4.68 16.42 5.56 16.43 5.56 16.43C6.47 16.5 6.95 17.4 6.95 17.4C7.76 18.83 9.07 18.42 9.59 18.18C9.67 17.57 9.9 17.16 10.16 16.93C8.16 16.7 6.05 15.9 6.05 12.35C6.05 11.34 6.4 10.52 6.97 9.87C6.88 9.64 6.56 8.69 7.06 7.41C7.06 7.41 7.82 7.16 9.5 8.34C10.21 8.14 10.97 8.04 11.72 8.04C12.47 8.04 13.23 8.14 13.94 8.34C15.62 7.16 16.38 7.41 16.38 7.41C16.88 8.69 16.56 9.64 16.47 9.87C17.04 10.52 17.39 11.34 17.39 12.35C17.39 15.91 15.27 16.7 13.27 16.92C13.59 17.2 13.88 17.76 13.88 18.61C13.88 19.83 13.87 20.98 13.87 21.45C13.87 21.73 14.05 22.05 14.56 21.95C18.53 20.6 21.4 16.78 21.4 12.25C21.4 6.58 16.92 2 12 2Z',
          },
          {
               label: 'LinkedIn',
               href: 'https://linkedin.com',
               path: 'M6.94 5C6.94 6.1 6.08 7 4.97 7C3.86 7 3 6.1 3 5C3 3.9 3.86 3 4.97 3C6.08 3 6.94 3.9 6.94 5ZM3.2 8.6H6.7V21H3.2V8.6ZM9.6 8.6H12.94V10.2H13C13.5 9.3 14.7 8.3 16.5 8.3C20 8.3 21 10.5 21 13.6V21H17.5V14.3C17.5 12.8 17 11.7 15.6 11.7C14.5 11.7 13.9 12.5 13.6 13.2C13.5 13.5 13.5 13.9 13.5 14.3V21H10V8.6H9.6Z',
          },
          {
               label: 'X',
               href: 'https://x.com',
               path: 'M18.9 3H21.6L15.6 10.1L22.7 21H17.2L12.9 14.9L8 21H5.3L11.7 13.4L4.9 3H10.6L14.4 8.6L18.9 3ZM18 19.3H19.5L9.7 4.6H8.1L18 19.3Z',
          },
     ],
};

export default function AboutPage() {
     return (
          <main
               className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} relative overflow-hidden bg-[#0a0e27] font-[family-name:var(--font-body)] text-white min-h-screen selection:bg-sky-500/30 selection:text-sky-200`}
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
                    <path d="M -50 220 C 300 160, 500 300, 900 160 S 1200 100, 1300 140" stroke="url(#g1)" strokeWidth="1.4" fill="none" />
                    <path d="M -50 800 C 300 740, 500 880, 900 740 S 1200 680, 1300 720" stroke="url(#g2)" strokeWidth="1.4" fill="none" />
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

               <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                    {/* Hero Section */}
                    <section className="mx-auto max-w-7xl pt-14 pb-12 text-center sm:pt-20 sm:pb-16">
                         <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-indigo-400/10 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.16em] text-blue-300 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
                              <span className="relative flex h-2 w-2">
                                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                                   <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                              </span>
                              ABOUT US
                         </div>
                         <h1 className="mb-4 font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight">
                              Built for people who{' '}
                              <span className="bg-[linear-gradient(100deg,#3b82f6_10%,#38bdf8_45%,#6366f1_90%)] bg-clip-text text-transparent">
                                   hate waiting.
                              </span>
                         </h1>
                         <p className="mx-auto max-w-5xl text-sm leading-relaxed text-[#a3aed9]">
                              LineLens started as a simple question: why do we still guess when the next line will
                              arrive? We built a platform that turns live positions into one honest number, so you
                              spend less time waiting and more time actually going places.
                         </p>
                    </section>

                    {/* Stats Grid */}
                    <section className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-white/[0.02] py-6 px-4 backdrop-blur-md shadow-2xl">
                         <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                              {STATS.map((s) => (
                                   <div key={s.label} className="flex flex-col items-center gap-0.5 py-3 sm:py-0">
                                        <span className="font-[family-name:var(--font-mono)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                             {s.num}
                                        </span>
                                        <span className="text-xs font-medium tracking-wide text-[#7c85ab] uppercase">{s.label}</span>
                                   </div>
                              ))}
                         </div>
                    </section>

                    {/* Developer Card Section */}
                    <section className="py-14 sm:py-20">
                         {/* Section Header */}
                         <div className="mb-8 text-center sm:mb-10">
                              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl text-white">
                                   Meet the developer
                              </h2>
                              <p className="mx-auto mt-2 max-w-md text-sm text-[#a3aed9]">
                                   LineLens is designed and built by one person, end to end from the ETA models to
                                   every pixel on this page.
                              </p>
                         </div>

                         {/* Developer Card */}
                         <div className="group relative mx-auto max-w-7xl rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.05] to-white/[0.02] p-6 sm:p-8 backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 hover:border-white/20 hover:shadow-[0_10px_30px_-10px_rgba(59,130,246,0.2)]">

                              {/* Profile Avatar */}
                              <div className="relative shrink-0 ">
                                   <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 opacity-20 blur-md transition-opacity duration-300 group-hover:opacity-40" />
                                   <Image
                                        src={DEVELOPER.photo}
                                        alt={DEVELOPER.name}
                                        width={112}
                                        height={112}
                                        className="relative h-40 w-40 rounded-full border-2 border-white/15 object-cover shadow-inner"
                                   />
                              </div>

                              {/* Info & Content */}
                              <div className="text-center sm:text-left flex-1">
                                   <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                                        {DEVELOPER.name}
                                   </h3>
                                   <p className="mb-3 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.14em] text-sky-400">
                                        {DEVELOPER.role.toUpperCase()}
                                   </p>

                                   <p className="mb-6 text-sm leading-relaxed text-[#a3aed9]">
                                        {DEVELOPER.bio}
                                   </p>

                                   {/* Links & Email */}
                                   <div className="flex items-center justify-center sm:justify-start gap-2.5">
                                        {/* Email Link */}
                                        <a
                                             href={`mailto:${DEVELOPER.email}`}
                                             aria-label="Email"
                                             className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a3aed9] transition-all hover:scale-105 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300"
                                        >
                                             <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                                                  <path
                                                       d="M4 6h16v12H4V6ZM4 6l8 7 8-7"
                                                       stroke="currentColor"
                                                       strokeWidth="1.6"
                                                       strokeLinecap="round"
                                                       strokeLinejoin="round"
                                                  />
                                             </svg>
                                        </a>

                                        {/* Dynamic Social Links */}
                                        {DEVELOPER.links.map((link) => (
                                             <a
                                                  key={link.label}
                                                  href={link.href}
                                                  aria-label={link.label}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a3aed9] transition-all hover:scale-105 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300"
                                             >
                                                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                                                       <path d={link.path} />
                                                  </svg>
                                             </a>
                                        ))}
                                   </div>
                              </div>
                         </div>
                    </section>
               </div>
          </main>
     );
}