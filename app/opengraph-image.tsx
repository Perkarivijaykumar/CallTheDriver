import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';
export const alt = 'CallTheDriver — book a verified driver in Hyderabad';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Default social share card, generated at build time. */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #131d43 0%, #1f47d6 100%)',
          padding: '72px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: '#ffb120',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#131d43',
              fontSize: 32,
            }}
          >
            ●
          </div>
          CallTheDriver
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, maxWidth: 900 }}>
            A verified driver at your door in minutes.
          </div>
          <div style={{ fontSize: 30, color: '#bcd3ff', maxWidth: 860 }}>
            Instant city rides · Outstation trips · Hourly &amp; monthly drivers — across Hyderabad.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 24, color: '#8eb6ff' }}>
          {siteConfig.url.replace(/^https?:\/\//, '')} · Built by Vision Thoughts, Hyderabad
        </div>
      </div>
    ),
    size,
  );
}
