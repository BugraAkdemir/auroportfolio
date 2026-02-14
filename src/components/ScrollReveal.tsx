import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface ScrollRevealProps {
    children: React.ReactNode
    delay?: number
    direction?: 'up' | 'down' | 'left' | 'right'
    className?: string
}

export default function ScrollReveal({
    children,
    delay = 0,
    direction = 'up',
    className = '',
}: ScrollRevealProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    const dirMap = {
        up: { y: 40, x: 0 },
        down: { y: -40, x: 0 },
        left: { y: 0, x: 40 },
        right: { y: 0, x: -40 },
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, ...dirMap[direction] }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    )
}
