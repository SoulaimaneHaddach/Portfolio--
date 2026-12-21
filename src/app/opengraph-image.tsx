import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

// Social preview card used when the site is shared (LinkedIn, X, WhatsApp, Slack...).
// Generated at build time, so there is no image file to keep in sync.
export const alt = `${site.name} – ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
          color: '#f8fafc',
        }}
      >
        <div style={{ fontSize: 28, color: '#94a3b8', letterSpacing: 6, textTransform: 'uppercase' }}>
          Portfolio
        </div>
        <div style={{ fontSize: 92, fontWeight: 700, marginTop: 24 }}>{site.name}</div>
        <div style={{ fontSize: 44, color: '#cbd5e1', marginTop: 12 }}>{site.role}</div>
        <div style={{ fontSize: 28, color: '#64748b', marginTop: 56 }}>
          React · Node.js · Express · MySQL · IT Systems
        </div>
      </div>
    ),
    size,
  );
}
