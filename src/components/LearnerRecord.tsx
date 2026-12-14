'use client'

import { useEffect, useRef } from 'react'

/** Synthetic example of what a bursar sees for one learner. Labelled "Example" on the page. */
const rows = [
  { no: '004127', date: '12 Jan', channel: 'Airtel Money', amount: '40,000' },
  { no: '004311', date: '03 Feb', channel: 'TNM Mpamba', amount: '25,000' },
  { no: '004502', date: '01 Mar', channel: 'Bank deposit', amount: '20,000' },
]

export function LearnerRecord() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    // Already on screen when the page opens: show it as is, no animation.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    el.classList.add('js-armed')
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('is-written')
          io.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="record" ref={ref}>
      <div className="record-head">
        <div>
          <strong>Thandiwe Banda · Standard 6</strong>
          <div className="num" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
            Term 1 fees · MK 85,000
          </div>
        </div>
        <span className="example-tag">Example</span>
      </div>
      <table>
        <caption className="hp">Example: receipts filed under one learner</caption>
        <thead>
          <tr>
            <th scope="col">Receipt</th>
            <th scope="col">Date</th>
            <th scope="col">Paid by</th>
            <th scope="col" className="amt">
              MK
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.no}>
              <td className="num">Nº {r.no}</td>
              <td>{r.date}</td>
              <td>{r.channel}</td>
              <td className="amt">{r.amount}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>Balance</td>
            <td className="amt">0</td>
          </tr>
        </tfoot>
      </table>
      <span className="stamp">Paid</span>
    </div>
  )
}
