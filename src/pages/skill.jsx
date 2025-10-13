import React, { useEffect, useState } from 'react'

const skills = [
  { id: 'js', name: 'JavaScript', level: 92 },
  { id: 'react', name: 'React', level: 88 },
  { id: 'css', name: 'CSS', level: 82 },
  { id: 'node', name: 'Node.js', level: 75 },
]

export default function Skill() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120)
    return () => clearTimeout(t)
  }, [])

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Skills</h1>
      <p style={{ color: '#475569' }}>A snapshot of my core competencies.</p>

      <div style={{ marginTop: 18, display: 'grid', gap: 12 }}>
        {skills.map((s) => (
          <div key={s.id} style={styles.skillRow}>
            <div style={styles.skillInfo}>
              <div style={{ fontWeight: 600 }}>{s.name}</div>
              <div style={{ color: '#94a3b8', fontSize: 13 }}>{s.level}%</div>
            </div>
            <div style={styles.barBg} aria-hidden>
              <div
                style={{
                  ...styles.barFill,
                  width: mounted ? `${s.level}%` : '0%',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

const styles = {
  container: { padding: 32, maxWidth: 760, margin: '0 auto' },
  heading: { fontSize: 28, marginBottom: 6 },
  skillRow: { display: 'flex', flexDirection: 'column', gap: 8 },
  skillInfo: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  barBg: {
    height: 12,
    background: '#f1f5f9',
    borderRadius: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    background: 'linear-gradient(90deg,#34d399,#10b981)',
    borderRadius: 8,
    transition: 'width 900ms cubic-bezier(.2,.9,.3,1)'
  }
}
