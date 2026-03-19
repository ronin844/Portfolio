import React from 'react'
import { PORTFOLIO_DATA } from '../constants'

const Footer = () => {
  return (
    <footer className="mt-6 border-t border-slate-300/10 bg-slate-950/55 px-4 py-8 text-center backdrop-blur-xl">
      <p className="text-sm font-semibold text-slate-200">{PORTFOLIO_DATA.name}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">Software Developer · Competitive Programmer</p>
      <p className="mt-4 text-xs text-slate-500">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  )
}

export default Footer
