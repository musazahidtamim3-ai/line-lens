import Link from 'next/link';
import { Space_Grotesk, Inter } from 'next/font/google';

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

const NAV_LINKS = [
     { href: '/', label: 'Home' },
     { href: '/explore', label: 'Explore' },
     { href: '/live', label: 'Live Now' },
     { href: '/reports', label: 'My Reports' },
     { href: '/about-us', label: 'About Us' },
];

const Navbar = () => {
     return (
          <header
               className={`${spaceGrotesk.variable} ${inter.variable} sticky top-0 z-50 border-b border-white/10 bg-[#0a0e27]/95 backdrop-blur-md font-[family-name:var(--font-body)]`}
          >
               <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
                    {/* logo */}
                    <Link href="/" className="flex items-center gap-2.5">
                         <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_14px_rgba(37,99,235,0.4)]">
                              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                                   <circle cx="11" cy="11" r="6.5" stroke="white" strokeWidth="1.8" />
                                   <path d="M15.5 15.5L20 20" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                              </svg>
                         </span>
                         <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
                              LineLens
                         </span>
                    </Link>

                    {/* nav links */}
                    <ul className="hidden items-center gap-8 text-sm font-medium text-[#a3aed9] md:flex">
                         {NAV_LINKS.map((link) => (
                              <li key={link.label}>
                                   <Link href={link.href} className="transition-colors hover:text-white">
                                        {link.label}
                                   </Link>
                              </li>
                         ))}
                    </ul>

                    {/* actions */}
                    <div className="flex items-center gap-3">
                         <Link
                              href="/auth/login"
                              className="hidden rounded-[8px] border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/5 sm:inline-block"
                         >
                              Log in
                         </Link>
                         <Link
                              href="/auth/register"
                              className="rounded-[8px] bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)] transition-transform hover:-translate-y-0.5"
                         >
                              Sign Up
                         </Link>
                    </div>
               </div>
          </header>
     );
};

export default Navbar;