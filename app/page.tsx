import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'CatchON TV USA | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://catchon-iptv-usa.com/', languages: { en: 'https://catchon-iptv-usa.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'CatchON TV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://catchon-iptv-usa.com/hero-catchonus.jpg',
  brand: { '@type': 'Brand', name: 'CatchON TV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CatchON TV USA',
  url: 'https://catchon-iptv-usa.com/',
  logo: 'https://catchon-iptv-usa.com/logo-catchon-usa.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@catchon-iptv-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@catchon-iptv-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

const FEATURES = [
  {
    kicker: 'SPORTS',
    title: 'Premium sports & PPV',
    text: 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.',
    points: ['NFL on FOX, CBS, NBC and ESPN', 'NBA on ESPN, TNT and ABC', 'UFC and boxing pay-per-view included'],
    image: '/blog-catchonus-05.jpg',
    alt: 'American football on a big living room TV',
  },
  {
    kicker: 'PICTURE',
    title: 'True 4K & 8K',
    text: 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.',
    points: ['25 Mbps steady for 4K', 'Wired Ethernet beats Wi-Fi', 'Test the picture free for 24 hours first'],
    image: '/blog-catchonus-13.jpg',
    alt: 'Ultra-sharp 4K nature scene on a big TV',
  },
  {
    kicker: 'FAMILY',
    title: 'One plan, every screen',
    text: 'The game on the living-room TV while the kids watch their show in their room. Multi-device annual plans on Premium: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 a year.',
    points: ['Nickelodeon, Disney Channel, Cartoon Network', '185,000+ movies for Friday movie night', 'Basic multi-device from $109.99 a year'],
    image: '/blog-catchonus-17.jpg',
    alt: 'Family movie night on the sofa',
  },
  {
    kicker: 'TRY BEFORE YOU PAY',
    title: 'Try it free. Pay nothing.',
    text: 'Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed. Pay only when you are 100% convinced.',
    points: ['No card details needed', '7-day refund window', 'WhatsApp support 24/7', 'Cancel anytime'],
    image: '/blog-catchonus-08.jpg',
    alt: 'Hand holding a remote towards a glowing TV',
  },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />

      {/* SPLIT HERO — text left / image right */}
      <section className="border-b-2 border-[#12284b] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="text-xs font-extrabold tracking-[0.3em] text-[#a31621] sm:text-sm">MORE THAN 185,000+ STREAMS</p>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              Catch every game, <span className="grad-text">every show, live</span> — CatchON TV USA in 4K &amp; 8K
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <div className="mt-8 max-w-md">
              <CtaPair buyText="BUY NOW" trialText="START MY FREE 24-HOUR TRIAL" />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-700">✓ No card details needed &nbsp;•&nbsp; ✓ 7-day refund window &nbsp;•&nbsp; ✓ WhatsApp support 24/7 &nbsp;•&nbsp; ✓ Cancel anytime</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
            <p className="mt-4 text-sm"><Link href="/plans" className="font-bold text-brand-dark">Or compare all plans &amp; prices →</Link></p>
          </div>
          <div>
            <div className="border-2 border-[#12284b] shadow-[8px_8px_0_#a31621]">
              <Image src="/hero-catchonus.jpg" alt="CatchON TV USA — 4K sports and movies at home" width={1600} height={900} className="kenburns w-full object-cover" priority />
            </div>
            <aside className="card mt-6 p-6" aria-label="Tonight on TV">
              <p className="text-xs font-extrabold tracking-[0.25em] text-[#a31621]">TONIGHT ON TV</p>
              <h2 className="mt-2 text-2xl text-slate-900">What to watch tonight</h2>
              <ul className="mt-4 space-y-3">
                {TONIGHT.map((t) => (
                  <li key={t.ch + t.time} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                    <span className="w-16 shrink-0 font-display text-lg font-extrabold text-[#a31621]">{t.time}</span>
                    <span>
                      <span className="block text-sm font-bold text-slate-900">{t.ch}</span>
                      <span className="block text-sm text-slate-500">{t.show}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
              <div className="mt-5">
                <CtaPair small buyText="BUY NOW" trialText="WATCH IT FREE TONIGHT" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-[#12284b] text-white" aria-label="Service statistics">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <p className="text-center text-xs font-extrabold tracking-[0.3em] text-[#ffc93c]">TRY IT FREE — NO CARD, NO RISK</p>
          <div className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
            <Counter value={57000} suffix="+" label="Live channels" />
            <Counter value={185000} suffix="+" label="Movies &amp; series" />
            <Counter value={49000} suffix="+" label="Series in the library" />
            <Counter value={24} suffix="/7" label="WhatsApp support" />
          </div>
        </div>
        <div className="overflow-hidden border-t border-white/20 py-4" aria-label="Channels">
          <div className="marquee-track gap-8">
            {[...CHANNELS, ...CHANNELS].map((c, i) => (
              <span key={i} className="whitespace-nowrap border border-white/40 bg-white px-4 py-2 text-sm font-bold text-slate-800">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#a31621]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-slate-900">Try it free, <span className="grad-text">then decide</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every card has Buy Now on top and the free trial right underneath.</p>
        <div className="mt-10"><PricingSection /></div>
      </section>

      {/* FEATURES — alternating image/text rows */}
      <section className="border-y-2 border-[#12284b] bg-[#eef3fa]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#a31621]">WHY CATCHON TV USA</p>
          <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-slate-900">Why CatchON TV USA</h2>
          <div className="mt-12 space-y-16">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="border-2 border-[#12284b] shadow-[8px_8px_0_#ffa51f]">
                    <Image src={f.image} alt={f.alt} width={1200} height={675} className="w-full object-cover" loading="lazy" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <p className="text-xs font-extrabold tracking-[0.3em] text-[#a31621]">{f.kicker}</p>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.text}</p>
                  <ul className="mt-4 space-y-2 text-sm font-semibold text-slate-800">
                    {f.points.map((p) => <li key={p}>✓ {p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-extrabold tracking-[0.25em] text-[#a31621]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center font-display text-4xl font-extrabold tracking-tight text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-10 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-extrabold tracking-tight text-slate-900">Frequently asked questions</h2>
        <div className="mt-10 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <TrialBanner title="Still unsure? Try before you pay" />
    </>
  );
}
