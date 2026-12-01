import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support 24/7',
  description:
    'Contact CatchON TV USA on WhatsApp 24/7: +212 604 034 330 or info@catchon-iptv-usa.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://catchon-iptv-usa.com/contact', languages: { en: 'https://catchon-iptv-usa.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
