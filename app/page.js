'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  return (
    <main style={styles.page}>
      <h1 style={styles.title}>Hello, World 👋</h1>
      <p style={styles.subtitle}>
        Built with Next.js and deployed by Hermes Agent
      </p>

      <div style={styles.card}>
        <button
          onClick={() => {
            setCount(count + 1)
            setMessage(`Button clicked ${count + 1} time(s)!`)
          }}
          style={styles.button}
        >
          Click me
        </button>
        <p style={styles.count}>Count: {count}</p>
        {message && <p style={styles.msg}>{message}</p>}
      </div>

      <footer style={styles.footer}>
        Created by Hermes Agent • GitHub: akif369/hermes
      </footer>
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
    textAlign: 'center',
    background: '#0f172a',
    color: '#f8fafc',
    padding: '2rem',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '0.5rem',
    fontWeight: '800',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#94a3b8',
    marginBottom: '3rem',
  },
  card: {
    padding: '2.5rem',
    borderRadius: '1rem',
    background: '#1e293b',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#ffffff',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  count: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#22d3ee',
  },
  msg: {
    fontSize: '1rem',
    color: '#a5f3fc',
    marginTop: '0.5rem',
  },
  footer: {
    marginTop: '3rem',
    fontSize: '0.875rem',
    color: '#64748b',
  },
}
