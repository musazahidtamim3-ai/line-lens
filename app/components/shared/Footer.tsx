import Link from 'next/link';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
     subsets: ['latin'],
     weight: ['600', '700'],
     variable: '--font-display',
});
const inter = Inter({
     subsets: ['latin'],
     weight: ['400', '500', '600'],
     variable: '--font-body',
});
const jetbrainsMono = JetBrains_Mono({
     subsets: ['latin'],
     weight: ['400', '500'],
     variable: '--font-mono',
});

const FOOTER_COLUMNS = [
     {
          heading: 'Product',
          links: [
               { label: 'Explore', href: '/explore' },
               { label: 'Live Now', href: '/live' },
               { label: 'My Reports', href: '/reports' },
               { label: 'Pricing', href: '/pricing' },
          ],
     },
     {
          heading: 'Company',
          links: [
               { label: 'About Us', href: '/about' },
               { label: 'Careers', href: '/careers' },
               { label: 'Blog', href: '/blog' },
               { label: 'Press', href: '/press' },
          ],
     },
     {
          heading: 'Support',
          links: [
               { label: 'Help Center', href: '/help' },
               { label: 'Contact', href: '/contact' },
               { label: 'System Status', href: '/status' },
               { label: 'Privacy Policy', href: '/privacy' },
          ],
     },
];

const SOCIAL_LINKS = [
     {
          label: 'X',
          href: 'https://x.com',
          path: 'M18.9 3H21.6L15.6 10.1L22.7 21H17.2L12.9 14.9L8 21H5.3L11.7 13.4L4.9 3H10.6L14.4 8.6L18.9 3ZM18 19.3H19.5L9.7 4.6H8.1L18 19.3Z',
     },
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
];

const Footer = () => {
     return (
          <footer
               className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} relative overflow-hidden border-t border-white/10 bg-[#0a0e27] font-[family-name:var(--font-body)] text-white`}
          >
               {/* ambient glow — matches hero */}
               <div className="pointer-events-none absolute bottom-[-120px] left-1/2 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />

               <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 sm:px-8">
                    <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
                         {/* brand + newsletter */}
                         <div>
                              <Link href="/" className="mb-4 flex w-fit items-center gap-2.5">
                                   <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_14px_rgba(37,99,235,0.4)]">
                                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                                             <circle cx="11" cy="11" r="6.5" stroke="white" strokeWidth="1.8" />
                                             <path d="M15.5 15.5L20 20" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                                        </svg>
                                   </span>
                                   <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                                        LineLens
                                   </span>
                              </Link>

                              <p className="mb-6 max-w-[300px] text-sm leading-relaxed text-[#a3aed9]">
                                   Live arrival intelligence for every line you depend on — know exactly when you&apos;ll get there.
                              </p>

                              <form className="flex max-w-[320px] gap-2">
                                   <input
                                        type="email"
                                        placeholder="Your email"
                                        className="w-full rounded-[8px] border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-[#6c76a8] outline-none transition-colors focus:border-sky-400/50"
                                   />
                                   <button
                                        type="submit"
                                        className="shrink-0 rounded-[8px] bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)] transition-transform hover:-translate-y-0.5"
                                   >
                                        Join
                                   </button>
                              </form>
                         </div>

                         {/* link columns */}
                         {FOOTER_COLUMNS.map((col) => (
                              <div key={col.heading}>
                                   <h3 className="mb-4 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] text-[#6c76a8]">
                                        {col.heading.toUpperCase()}
                                   </h3>
                                   <ul className="flex flex-col gap-3">
                                        {col.links.map((link) => (
                                             <li key={link.label}>
                                                  <Link
                                                       href={link.href}
                                                       className="text-sm text-[#a3aed9] transition-colors hover:text-white"
                                                  >
                                                       {link.label}
                                                  </Link>
                                             </li>
                                        ))}
                                   </ul>
                              </div>
                         ))}
                    </div>

                    {/* bottom bar */}
                    <div className="flex flex-col items-center gap-4 border-t border-white/10 py-6 sm:flex-row sm:justify-between">
                         <p className="font-[family-name:var(--font-mono)] text-xs text-[#6c76a8]">
                              © {new Date().getFullYear()} LineLens. All rights reserved.
                         </p>

                         <div className="flex items-center gap-3">
                              {SOCIAL_LINKS.map((social) => (
                                   <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a3aed9] transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                                   >
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                                             <path d={social.path} />
                                        </svg>
                                   </a>
                              ))}
                         </div>
                    </div>
               </div>
          </footer>
     );
};

export default Footer;