import React, { useState } from 'react'

const sampleProjects = [
  {
    id: 1,
    title: 'Interactive Dashboard',
    summary: 'A realtime analytics dashboard with custom charts and filters.',
    details:
      'Built with React, D3 and WebSockets. Features live updates, role-based views and exportable reports.',
    tags: ['React', 'D3', 'WebSockets'],
  },
  {
    id: 2,
    title: 'E‑commerce Platform',
    summary: 'Full-stack e‑commerce with payments and inventory sync.',
    details:
      'Implemented product catalogs, checkout flow, Stripe integration and background job processing for inventory.',
    tags: ['Node.js', 'Postgres', 'Stripe'],
  },
  {
    id: 3,
    title: 'Portfolio Website',
    summary: 'This portfolio site with interactive pages and animations.',
    details: 'Responsive, accessible, and built with Vite + React. Includes CMS integration.',
    tags: ['React', 'Vite', 'CSS'],
  },
]

export default function Project() {
  const [active, setActive] = useState(null)

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Selected Projects</h1>

      <section style={styles.grid}>
        {sampleProjects.map((p) => (
          <article key={p.id} style={styles.card}>
            <h2 style={styles.cardTitle}>{p.title}</h2>
            <p style={styles.cardSummary}>{p.summary}</p>
            <div style={styles.tagRow}>
              {p.tags.map((t) => (
                <span key={t} style={styles.tag}>
                  {t}
                </span>
              ))}
            </div>
            <div style={styles.cardActions}>
              <button style={styles.button} onClick={() => setActive(p)}>
                View details
              </button>
              <a style={styles.link} href="#contact">
                Hire me
              </a>
            </div>
          </article>
        ))}
      </section>

      {active && (
        <div style={styles.modalBackdrop} onClick={() => setActive(null)}>
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <h3 style={{ marginTop: 0 }}>{active.title}</h3>
            <p>{active.details}</p>
            <div style={{ marginTop: 12 }}>
              {active.tags.map((t) => (
                <span key={t} style={styles.tag}>
                  {t}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 18, textAlign: 'right' }}>
              <button style={styles.buttonAlt} onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

const styles = {
  container: { padding: '32px', maxWidth: 1000, margin: '0 auto' },
  heading: { fontSize: 28, marginBottom: 18, color: '#0f172a' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 18,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    background: 'white',
    boxShadow: '0 6px 18px rgba(15,23,42,0.06)',
    transition: 'transform 180ms ease, box-shadow 180ms ease',
  },
  cardTitle: { margin: '0 0 8px 0', fontSize: 18 },
  cardSummary: { margin: 0, color: '#334155' },
  tagRow: { marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' },
  tag: {
    background: '#eef2ff',
    color: '#3730a3',
    padding: '6px 8px',
    borderRadius: 8,
    fontSize: 12,
  },
  cardActions: { marginTop: 14, display: 'flex', gap: 10, alignItems: 'center' },
  button: {
    background: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: 8,
    cursor: 'pointer',
  },
  buttonAlt: {
    background: '#e6eef8',
    color: '#0f172a',
    border: 'none',
    padding: '8px 12px',
    borderRadius: 8,
    cursor: 'pointer',
  },
  link: { marginLeft: 6, color: '#2563eb', textDecoration: 'none' },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(2,6,23,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 60,
    padding: 20,
  },
  modal: {
    background: 'white',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    maxWidth: 680,
    boxShadow: '0 12px 40px rgba(2,6,23,0.4)',
  },
}
