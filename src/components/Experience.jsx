import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../constants'

const Experience = () => {
  return (
    <section className="section-shell">
      <p className="section-kicker">Leadership & Experience</p>
      <h2 className="section-title">Roles where I delivered impact beyond code.</h2>

      <div className="mt-8 space-y-5">
        {PORTFOLIO_DATA.experience.map((item, index) => (
          <motion.article
            key={`${item.company}-${item.start}`}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-slate-100">{item.role}</h3>
                <p className="text-cyan-200">{item.company}</p>
              </div>
              <p className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-100">
                {item.start} - {item.end}
              </p>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
              {item.description.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Experience
