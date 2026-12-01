import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — site-wide rule (29 Nov 2026): every CTA button group
 * shows BOTH buttons stacked vertically, BUY on top, FREE TRIAL directly
 * underneath, same width. Never show only one of them in a CTA group.
 */
export default function CtaPair({
  buyText = 'BUY NOW',
  trialText = 'START MY FREE 24-HOUR TRIAL',
  className = '',
  small = false,
}: {
  buyText?: string;
  trialText?: string;
  className?: string;
  small?: boolean;
}) {
  const pad = small ? 'px-4 py-2 text-xs' : 'px-6 py-3 text-sm';
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <a
        href={BUY_LINK}
        className={`block w-full bg-[#a31621] ${pad} text-center font-bold tracking-wide text-white hover:bg-[#7f0e1a]`}
      >
        {buyText}
      </a>
      <a href={TRIAL_LINK} className={`grad-btn block w-full ${pad} text-center font-bold tracking-wide`}>
        {trialText}
      </a>
    </div>
  );
}
