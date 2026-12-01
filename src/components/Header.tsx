'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { TRIAL_LINK } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#12284b] bg-white">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="flex h-1" aria-hidden="true"><span className="flex-1 bg-[#a31621]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#12284b]" /></div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" aria-label="CatchON TV USA home">
          <Image src="/logo-catchon-usa.svg" alt="CatchON TV USA logo" width={190} height={43} className="h-10 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`border-b-2 px-1 py-1 text-sm font-extrabold tracking-wide ${pathname === n.href ? 'border-[#a31621] text-[#a31621]' : 'border-transparent text-slate-700 hover:border-[#12284b] hover:text-slate-900'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden w-44 shrink-0 sm:block">
          <CtaPair small buyText="BUY NOW" trialText="FREE TRIAL" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="border-2 border-[#12284b] px-3 py-2 text-slate-900 xl:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t-2 border-[#12284b] px-4 py-3 xl:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-slate-100 py-2 font-bold text-slate-800">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <CtaPair buyText="BUY NOW" trialText="START MY FREE 24-HOUR TRIAL" />
          </div>
        </nav>
      )}
    </header>
  );
}
