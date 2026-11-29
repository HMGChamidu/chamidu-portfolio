import { ImageResponse } from 'next/og';

export const alt = 'Chamidu Sandeepa, DevOps and full-stack engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const LIME = '#D0F050';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#080A06',
          color: '#F0F1E9',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 26,
            letterSpacing: 4,
            color: LIME,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: LIME,
              marginRight: 16,
            }}
          />
          AVAILABLE FOR INTERNSHIPS
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 132,
            lineHeight: 1,
            letterSpacing: -6,
          }}
        >
          <div style={{ display: 'flex' }}>Engineering</div>
          <div style={{ display: 'flex' }}>
            <span style={{ marginRight: 32 }}>with</span>
            <span style={{ color: LIME }}>intention.</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 30,
            color: '#A1A49A',
          }}
        >
          <div style={{ display: 'flex' }}>Chamidu Sandeepa</div>
          <div style={{ display: 'flex' }}>DevOps & Full-Stack Engineer</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
