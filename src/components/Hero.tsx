import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import Magnetic from './Magnetic'
import { heroData } from '../data/content'
import './Hero.css'

export default function Hero() {
    const [displayText, setDisplayText] = useState(heroData.name)
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

    const handleMouseOver = () => {
        let iteration = 0
        const originalText = heroData.name

        if (intervalRef.current) clearInterval(intervalRef.current)

        intervalRef.current = setInterval(() => {
            setDisplayText(originalText
                .split("")
                .map((letter, index) => {
                    if (index < iteration) {
                        return originalText[index]
                    }
                    if (letter === " ") return " "
                    return letters[Math.floor(Math.random() * 26)]
                })
                .join("")
            )

            if (iteration >= originalText.length) {
                if (intervalRef.current) clearInterval(intervalRef.current)
            }

            iteration += 1 / 3
        }, 30)
    }

    // Also run glitch briefly on load
    useEffect(() => {
        handleMouseOver()
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
        }
    }, [])

    return (
        <section className="hero" id="hero">
            <div className="hero__container">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                    <motion.span
                        className="hero__greeting"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        {heroData.greeting}
                    </motion.span>

                    <h1 className="hero__name" onMouseEnter={handleMouseOver}>
                        <span className="hero__name-line glitch-text">
                            {displayText}
                        </span>
                    </h1>

                    <motion.p
                        className="hero__role"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        {heroData.role}
                    </motion.p>

                    <motion.p
                        className="hero__description"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.65 }}
                    >
                        {heroData.description}
                    </motion.p>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                    >
                        <Magnetic strength={0.4}>
                            <a href={heroData.actions.primary.href} className="btn btn--primary">
                                {heroData.actions.primary.label}
                            </a>
                        </Magnetic>
                        <Magnetic strength={0.4}>
                            <a href={heroData.actions.secondary.href} className="btn btn--outline">
                                <Download size={16} />
                                {heroData.actions.secondary.label}
                            </a>
                        </Magnetic>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero__visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="hero__orb hero__orb--1" />
                    <div className="hero__orb hero__orb--2" />
                    <div className="hero__code-block glass-card">
                        <div className="hero__code-dots">
                            <span /><span /><span />
                        </div>
                        <pre className="hero__code">
                            {heroData.codeSnippet}
                        </pre>
                    </div>
                </motion.div>
            </div>

            <motion.a
                href="#about"
                className="hero__scroll"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <ArrowDown size={18} />
                <span>Scroll</span>
            </motion.a>

            <div className="hero__gradient-blur" />
        </section>
    )
}
