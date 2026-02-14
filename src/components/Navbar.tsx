import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Magnetic from './Magnetic'
import { navbarData } from '../data/content'
import './Navbar.css'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="navbar__inner">
                <a href="#" className="navbar__logo">
                    <span className="navbar__logo-bracket">{navbarData.logo.start}</span>
                    {navbarData.logo.text}
                    <span className="navbar__logo-dot gradient-text">/</span>
                    <span className="navbar__logo-bracket">{navbarData.logo.end}</span>
                </a>

                <ul className="navbar__links">
                    {navbarData.links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="navbar__link">{link.label}</a>
                        </li>
                    ))}
                </ul>

                <div className="navbar__desktop-cta">
                    <Magnetic strength={0.4}>
                        <a href={navbarData.cta.href} className="btn btn--primary navbar__cta">
                            {navbarData.cta.label}
                        </a>
                    </Magnetic>
                </div>

                <button
                    className="navbar__toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="navbar__mobile"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {navbarData.links.map((link, i) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                className="navbar__mobile-link"
                                onClick={() => setMobileOpen(false)}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.08 }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                        <a
                            href={navbarData.cta.href}
                            className="btn btn--primary"
                            style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                            onClick={() => setMobileOpen(false)}
                        >
                            {navbarData.cta.label}
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
