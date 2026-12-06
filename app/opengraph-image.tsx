import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'ELKHAL Abdessamad - Full Stack Software Engineer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
          position: 'relative',
        }}
      >
        {/* Effet de grille en arrière-plan */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(139, 92, 246, 0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Halo lumineux */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Contenu */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            padding: '60px',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 20px',
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '24px',
              fontSize: '18px',
              color: '#c4b5fd',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#a78bfa',
                boxShadow: '0 0 10px rgba(167, 139, 250, 0.5)',
              }}
            />
            Available for work
          </div>

          <h1
            style={{
              fontSize: '72px',
              fontWeight: 900,
              background: 'linear-gradient(to right, #ffffff 20%, #c4b5fd 40%, #ffffff 60%)',
              backgroundClip: 'text',
              color: 'transparent',
              margin: 0,
              textAlign: 'center',
              letterSpacing: '-0.02em',
            }}
          >
            ELKHAL Abdessamad
          </h1>

          <p
            style={{
              fontSize: '32px',
              color: '#94a3b8',
              margin: 0,
              textAlign: 'center',
              maxWidth: '900px',
            }}
          >
            Full-Stack Software Engineer specializing in microservices, Spring Boot, React & AI/ML integration
          </p>

          <div
            style={{
              display: 'flex',
              gap: '20px',
              marginTop: '20px',
            }}
          >
            {['Spring Boot', 'React', 'Angular', 'AI/ML', 'Microservices'].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: '10px 20px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  fontSize: '20px',
                  color: '#cbd5e1',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
