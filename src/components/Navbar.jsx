import React, { useState } from 'react'
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiCodechef, SiLeetcode, SiCodeforces } from 'react-icons/si'
import { Link, NavLink } from 'react-router-dom'
import { PORTFOLIO_DATA } from '../constants'
import logo from '../assets/logo.svg'
import './Navbar.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <nav className="navbar fixed top-0 z-50 w-full px-3 py-3 md:px-6">
      <div className="nav-container mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-3 backdrop-blur-xl">
        <Link className="nav-logo flex cursor-pointer items-center gap-3" to="/" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Prasoon Singh logo" className="brand-logo h-11 w-11 rounded-xl" />
          <span className="text-base font-semibold text-slate-100 md:text-lg">Prasoon Singh</span>
        </Link>

        <ul className={isOpen ? 'nav-list open' : 'nav-list'}>
          {links.map((link) => (
            <li key={link.path} className="nav-item">
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'is-active' : ''}`
                }
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-socials hidden gap-4 md:flex">
          <a href={PORTFOLIO_DATA.github} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub profile">
            <FaGithub />
          </a>
          <a
            href={PORTFOLIO_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin />
          </a>
          <a href={PORTFOLIO_DATA.codechef} target="_blank" rel="noopener noreferrer" className="social-icon" title="CodeChef" aria-label="CodeChef profile">
            <SiCodechef />
          </a>
          <a href={PORTFOLIO_DATA.leetcode} target="_blank" rel="noopener noreferrer" className="social-icon" title="LeetCode" aria-label="LeetCode profile">
            <SiLeetcode />
          </a>
          <a href={PORTFOLIO_DATA.codeforces} target="_blank" rel="noopener noreferrer" className="social-icon" title="Codeforces" aria-label="Codeforces profile">
            <SiCodeforces />
          </a>
        </div>

        <button className="menu-btn text-xl text-slate-100 md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation menu">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
