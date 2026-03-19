import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaTrophy, FaCode, FaRocket } from 'react-icons/fa'
import { PORTFOLIO_DATA } from '../constants'
import './Hero.css'

const Hero = () => {
  const navigate = useNavigate()

  useEffect(() => {
    return () => undefined
  }, [navigate])

  return (
    <section className="hero relative overflow-hidden px-4 pb-20 pt-28 md:px-8 md:pt-32">
      <div className="hero-glass absolute inset-0" />
      <div className="hero-content relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="hero-text">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="hero-kicker">
            AVAILABLE FOR SOFTWARE INTERNSHIPS
          </motion.span>

          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }} className="hero-name mt-4">
            {PORTFOLIO_DATA.name}
          </motion.h1>

          <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }} className="hero-heading mt-4">
            Building intelligent products with <span>mathematical rigor</span> and engineering speed.
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="hero-role mt-5">
            {PORTFOLIO_DATA.role}
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="hero-blurb mt-4">
            {PORTFOLIO_DATA.bio}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="hero-actions mt-8 flex flex-wrap gap-3">
            <button onClick={() => navigate('/projects')} className="hero-btn hero-btn-primary">
              Explore Projects
              <FaArrowRight />
            </button>
            <button onClick={() => navigate('/contact')} className="hero-btn hero-btn-ghost">
              Let&apos;s Connect
            </button>
          </motion.div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card hero-panel grid-pattern p-6 md:p-8"
        >
          <h2 className="text-xl font-semibold text-slate-100">Quick Snapshot</h2>
          <div className="mt-5 space-y-4">
            <div className="hero-metric">
              <span className="hero-metric-icon"><FaCode /></span>
              <div>
                <p className="hero-metric-value">900+</p>
                <p className="hero-metric-label">Problems solved across coding platforms</p>
              </div>
            </div>
            <div className="hero-metric">
              <span className="hero-metric-icon"><FaTrophy /></span>
              <div>
                <p className="hero-metric-value">Top 5%</p>
                <p className="hero-metric-label">LeetCode Weekly Contest 485 global rank</p>
              </div>
            </div>
            <div className="hero-metric">
              <span className="hero-metric-icon"><FaRocket /></span>
              <div>
                <p className="hero-metric-value">AI + Full-Stack</p>
                <p className="hero-metric-label">Built RAG and healthcare platform projects</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      <div className="particles pointer-events-none absolute inset-0 z-0">
        {[...Array(22)].map((_, i) => (
          <motion.div
            key={i}
            className="particle absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 0.6 + 0.2
            }}
            animate={{
              y: [null, Math.random() * -500 + 500],
              x: [null, Math.random() * -500 + 500]
            }}
            transition={{
              duration: Math.random() * 14 + 14,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-200/30 md:h-2 md:w-2" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Hero
