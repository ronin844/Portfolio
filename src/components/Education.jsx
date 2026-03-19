import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../constants'

const Education = () => {
  const edu = PORTFOLIO_DATA.education

  return (
    <section className="section-shell">
      <p className="section-kicker">Academics</p>
      <h2 className="section-title">Strong quantitative foundation, applied to software systems.</h2>

      <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card mt-8 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-100">{edu.degree}</h3>
            <p className="mt-1 text-cyan-200">{edu.college}</p>
          </div>
          <div className="text-right">
            <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Duration</p>
            <p className="text-slate-100">{edu.year}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-cyan-300/20 bg-slate-900/60 px-4 py-3">
          <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Current CGPA</p>
          <p className="text-2xl font-semibold text-cyan-100">{edu.cgpa}</p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {edu.achievements.map((point) => (
            <p key={point} className="rounded-xl border border-slate-300/20 px-4 py-3 text-sm text-slate-300">
              {point}
            </p>
          ))}
        </div>
      </motion.article>
    </section>
  )
}

export default Education
