import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ParticleBackground from './components/ParticleBackground'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2200)
        return () => clearTimeout(timer)
    }, [])

    if (loading) return <LoadingScreen />

    return (
        <>
            <CustomCursor />
            <ParticleBackground />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Projects />
                <Experience />
                <TechStack />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
