import { useState, useCallback, useRef, MouseEvent } from 'react'

export function useMagnetic(strength: number = 0.5) {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null)

    const handleMouseMove = useCallback((e: MouseEvent) => {
        const { clientX, clientY } = e
        const element = ref.current
        if (!element) return

        const { left, top, width, height } = element.getBoundingClientRect()
        const centerX = left + width / 2
        const centerY = top + height / 2

        const x = (clientX - centerX) * strength
        const y = (clientY - centerY) * strength

        setPosition({ x, y })
    }, [strength])

    const handleMouseLeave = useCallback(() => {
        setPosition({ x: 0, y: 0 })
    }, [])

    return { position, ref, handleMouseMove, handleMouseLeave }
}
