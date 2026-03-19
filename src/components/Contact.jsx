import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../constants'

const Contact = () => {
  const links = [
    { name: 'GitHub', href: PORTFOLIO_DATA.github },
    { name: 'LinkedIn', href: PORTFOLIO_DATA.linkedin },
    { name: 'CodeChef', href: PORTFOLIO_DATA.codechef },
    { name: 'LeetCode', href: PORTFOLIO_DATA.leetcode },
    { name: 'Codeforces', href: PORTFOLIO_DATA.codeforces }
  ]

  return (
    <section className="section-shell">
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Let&apos;s collaborate on high-impact engineering work.</h2>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card mt-8 p-6 md:p-8">
        <div className="grid gap-4 text-slate-200 md:grid-cols-3">
          <div className="rounded-xl border border-slate-400/25 bg-slate-900/55 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Email</p>
            <a href={`mailto:${PORTFOLIO_DATA.email}`} className="mt-2 inline-block font-semibold text-cyan-100 hover:text-cyan-200">
              {PORTFOLIO_DATA.email}
            </a>
          </div>
          <div className="rounded-xl border border-slate-400/25 bg-slate-900/55 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Phone</p>
            <a href={`tel:${PORTFOLIO_DATA.phone}`} className="mt-2 inline-block font-semibold text-cyan-100 hover:text-cyan-200">
              {PORTFOLIO_DATA.phone}
            </a>
          </div>
          <div className="rounded-xl border border-slate-400/25 bg-slate-900/55 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Location</p>
            <p className="mt-2 font-semibold text-cyan-100">{PORTFOLIO_DATA.location}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {links.map((item) => (
            <a
              key={item.name}
              className="rounded-xl border border-cyan-300/24 bg-cyan-300/5 px-4 py-3 text-sm font-semibold text-slate-100 hover:border-cyan-300/50 hover:text-cyan-200"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
