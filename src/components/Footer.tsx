import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#a31621] bg-[#12284b] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center">
        <p className="text-xs font-extrabold tracking-[0.3em] text-[#ffc93c]">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/70">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <div className="mx-auto mt-6 max-w-md">
          <CtaPair buyText="BUY NOW" trialText="START MY FREE 24-HOUR TRIAL" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo-catchon-usa.svg" alt="CatchON TV USA logo" width={190} height={43} className="h-10 w-auto bg-white px-2 py-1" loading="lazy" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            CatchON TV USA review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-extrabold tracking-widest text-[#ffc93c]">CONTACT US</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><a href={TRIAL_LINK} className="hover:text-white">WhatsApp 24/7 — free trial</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li><Link href="/contact" className="hover:text-white">Contact page</Link></li>
          </ul>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-extrabold tracking-widest text-[#ffc93c]">EXPLORE</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-white">About CatchON TV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-extrabold tracking-widest text-[#ffc93c]">SUPPORT</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-white/60">
        © 2026 CatchON TV USA. All rights reserved. Not affiliated with CatchON TV — an independent review and setup guide.
      </div>
    </footer>
  );
}
