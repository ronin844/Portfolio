import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../constants'

const About = () => {
  return (
    <section className="section-shell">
      <p className="section-kicker">Profile</p>
      <h2 className="section-title">A builder who combines competitive coding and product thinking.</h2>
      <p className="section-subtitle">{PORTFOLIO_DATA.bio}</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {PORTFOLIO_DATA.achievements.map((achievement, index) => (
          <motion.article
            key={achievement}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="glass-card p-5"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-cyan-300">Highlight {String(index + 1).padStart(2, '0')}</p>
            <p className="mt-3 text-slate-200 leading-relaxed">{achievement}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default About
