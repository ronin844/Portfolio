import React from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { PORTFOLIO_DATA } from '../constants'

const Projects = () => {
  return (
    <section className="section-shell">
      <p className="section-kicker">Case Studies</p>
      <h2 className="section-title">Selected projects with measurable impact.</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card overflow-hidden"
          >
            <img src={project.image} alt={project.title} className="h-52 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">{project.category}</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-100">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-full border border-slate-400/25 px-2.5 py-1 text-xs text-slate-200">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                {project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300/25 px-3 py-2 text-sm font-semibold text-slate-100 hover:border-cyan-300/40 hover:text-cyan-200"
                  >
                    <FaGithub />
                    Source
                  </a>
                )}
                {project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-300/90 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
