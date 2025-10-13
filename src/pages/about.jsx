import React, { useEffect, useState } from 'react'
import avatar from '../assets/jojo.jpg'

export default function About() {
  const [years, setYears] = useState(0)
  const [projects, setProjects] = useState(0)

  useEffect(() => {
    let a = 0
    let b = 0
    const targetA = 6
    const targetB = 28
    const id = setInterval(() => {
      a += 1
      b += 2
      setYears((prev) => Math.min(prev + 1, targetA))
      setProjects((prev) => Math.min(prev + 2, targetB))
      if (a >= targetA && b >= targetB) clearInterval(id)
    }, 90)
    return () => clearInterval(id)
  }, [])

  return (
    <main style={styles.container}>
      <div style={styles.headerRow}>
        <img src={avatar} alt="Josha Gavrila Pradana" style={styles.avatar} />
        <div>
          <h1 style={styles.heading}>Josha Gavrila Pradana</h1>
          <p style={styles.lead}>
            I'm a product-minded developer who builds delightful, accessible web
            experiences. I focus on frontend performance, maintainable code and
            practical UX.
          </p>
        </div>
      </div>

      <section style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{years}+</div>
          <div style={styles.statLabel}>Years experience</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{projects}+</div>
          <div style={styles.statLabel}>Projects shipped</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>5</div>
          <div style={styles.statLabel}>Technologies</div>
        </div>
      </section>

      <section style={{ marginTop: 28 }}>
        <h2 style={{ fontSize: 18 }}>Career timeline</h2>
        <ol style={styles.timeline}>
          <li style={styles.timelineItem}>
            <strong>2024</strong>
            <div style={styles.timelineMeta}>Senior Developer — Acme Co</div>
            <p style={styles.timelinePara}>Led a team of 4 building internal
              tools and customer-facing dashboards. Improved load time by 45%.
            </p>
          </li>

          <li style={styles.timelineItem}>
            <strong>2021</strong>
            <div style={styles.timelineMeta}>Frontend Engineer — Webstart</div>
            <p style={styles.timelinePara}>Built reusable component library and
              contributed to design system improvements.</p>
          </li>

          <li style={styles.timelineItem}>
            <strong>2019</strong>
            <div style={styles.timelineMeta}>Developer — Startup X</div>
            <p style={styles.timelinePara}>Full-stack responsibilities on fast
              paced product iterations.</p>
          </li>
        </ol>
      </section>

      <a href="#contact" style={styles.ctaButton} aria-label="Contact me">
        Let's talk
      </a>
    </main>
  )
}

const styles = {
  container: { padding: 32, maxWidth: 880, margin: '0 auto' },
  headerRow: { display: 'flex', gap: 16, alignItems: 'center', marginBottom: 8 },
  avatar: { width: 96, height: 96, borderRadius: 12, flexShrink: 0 },
  heading: { fontSize: 28, marginBottom: 8 },
  lead: { color: '#475569', lineHeight: 1.6 },
  stats: { display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' },
  statCard: {
    background: '#fff',
    padding: 14,
    borderRadius: 10,
    minWidth: 160,
    boxShadow: '0 6px 20px rgba(2,6,23,0.05)'
  },
  statNumber: { fontSize: 22, fontWeight: 700 },
  statLabel: { color: '#64748b', marginTop: 6, fontSize: 13 },
  timeline: { listStyle: 'none', paddingLeft: 0, marginTop: 12 },
  timelineItem: { marginBottom: 14 },
  timelineMeta: { color: '#64748b', fontSize: 13, marginTop: 4 },
  timelinePara: { marginTop: 6, color: '#334155' },
  ctaButton: {
    display: 'inline-block',
    marginTop: 20,
    background: '#10b981',
    color: 'white',
    padding: '10px 14px',
    borderRadius: 8,
    textDecoration: 'none'
  }
}
