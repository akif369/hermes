'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [hovered, setHovered] = useState(false)

  const buttonStyle = {
    ...styles.button,
    boxShadow: hovered
      ? '0 0 30px rgba(99, 102, 241, 0.5)'
      : '0 10px 20px -5px rgba(99, 102, 241, 0.3)',
    transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
  }

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.style.position = 'fixed'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '0'
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    let width, height
    const particles = []

    function resize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    resize()

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
      })
    }

    function animate() {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`
        ctx.fill()
      })
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      document.body.removeChild(canvas)
    }
  }, [])

  return (
    <main style={{ ...styles.page, position: 'relative', zIndex: '1' }}>
      <div style={styles.blob1} />
      <div style={styles.blob2} />

      <div style={styles.card}>
        <div style={styles.badge}>HERMES • NEXT.JS</div>
        <h1 style={styles.title}>Hello, World<span style={styles.accent}>.</span></h1>
        <p style={styles.subtitle}>
          A modern, creative, professional starting point — built with Next.js 14 and deployed by Hermes Agent.
        </p>

        <div style={styles.interactions}>
          <button
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => setCount((c) => c + 1)}
            style={buttonStyle}
          >
            {hovered ? '✨ Activated' : 'Click me'}
            <span style={styles.countBadge}>{count}</span>
          </button>
          <a
            href="https://github.com/akif369/hermes"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            View on GitHub →
          </a>
        </div>

        <div style={styles.divider} />
        <p style={styles.footer}>
          Designed & deployed by Hermes Agent • {new Date().getFullYear()}
        </p>
      </div>
    </main>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f172a',
    color: '#f8fafc',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    padding: '2rem',
    overflowX: 'hidden',
  },
  blob1: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '40vw',
    height: '40vw',
    background:
      'radial-gradient(circle at 30% 40%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
    borderRadius: '50%',
    filter: 'blur(80px)',
    zIndex: '0',
    pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute',
    bottom: '-10%',
    right: '-10%',
    width: '35vw',
    height: '35vw',
    background:
      'radial-gradient(circle at 70% 60%, rgba(16, 185, 129, 0.12) 0%, transparent 50%)',
    borderRadius: '50%',
    filter: 'blur(80px)',
    zIndex: '0',
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    zIndex: '1',
    padding: '3.5rem 3rem',
    borderRadius: '1.5rem',
    background: 'rgba(30, 41, 59, 0.7)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
    textAlign: 'center',
    maxWidth: '600px',
    width: '100%',
  },
  badge: {
    display: 'inline-block',
    marginBottom: '1rem',
    padding: '0.5rem 1rem',
    borderRadius: '2rem',
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#818cf8',
    background: 'rgba(99, 102, 241, 0.15)',
    border: '1px solid rgba(99, 102, 241, 0.25)',
  },
  title: {
    fontSize: '3.25rem',
    fontWeight: '800',
    margin: '0 0 0.75rem 0',
    letterSpacing: '-0.03em',
    background:
      'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 40%, #94a3b8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  accent: {
    background: 'linear-gradient(135deg, #818cf8 0%, #22d3ee 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    margin: '0 0 2.5rem 0',
  },
  interactions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: '2rem',
  },
  button: {
    padding: '0.9rem 1.75rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#ffffff',
    background:
      'linear-gradient(135deg, #818cf8 0%, #6366f1 100%)',
    border: 'none',
    borderRadius: '0.75rem',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    gap: '0.5rem',
    display: 'inline-flex',
    alignItems: 'center',
  },
  countBadge: {
    marginLeft: '0.5rem',
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#22d3ee',
    background: 'rgba(34, 211, 238, 0.15)',
    padding: '0.2rem 0.6rem',
    borderRadius: '1rem',
  },
  link: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    textDecoration: 'none',
    borderBottom: '1px solid rgba(148, 163, 184, 0.4)',
    paddingBottom: '0.2rem',
    transition: 'color 0.2s ease',
  },
  divider: {
    width: '60%',
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)',
    margin: '2rem auto',
  },
  footer: {
    fontSize: '0.8rem',
    color: '#64748b',
    margin: '0',
  },
}
