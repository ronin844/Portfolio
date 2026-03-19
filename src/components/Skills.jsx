import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../constants'

const Skills = () => {
  const categories = Object.entries(PORTFOLIO_DATA.skills)

  return (
    <section className="section-shell">
      <p className="section-kicker">Technical Stack</p>
      <h2 className="section-title">Skills that turn ideas into production-ready products.</h2>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {categories.map(([key, skills], index) => (
          <motion.article
            key={key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="glass-card p-5"
          >
            <h3 className="mb-4 text-xl capitalize text-slate-100">{key}</h3>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-sm font-semibold text-cyan-100"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Skills
