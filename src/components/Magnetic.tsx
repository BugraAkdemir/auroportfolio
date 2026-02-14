import { cloneElement, ReactElement, useRef, useState, MouseEvent } from 'react'
import { motion } from 'framer-motion'

interface MagneticProps {
    children: ReactElement
    strength?: number
}

export default function Magnetic({ children, strength = 0.5 }: MagneticProps) {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const ref = useRef<HTMLDivElement>(null)

    const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const element = ref.current
        if (!element) return

        const { left, top, width, height } = element.getBoundingClientRect()
        const centerX = left + width / 2
        const centerY = top + height / 2

        const x = (clientX - centerX) * strength
        const y = (clientY - centerY) * strength

        setPosition({ x, y })
    }

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 })
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
            style={{ display: 'inline-block' }}
        >
            {cloneElement(children)}
        </motion.div>
    )
}
