import { useState, useCallback, MouseEvent } from 'react'

export function useTilt(strength: number = 10) {
    const [transform, setTransform] = useState('')
    const [transition, setTransition] = useState('')

    const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left // x position within the element
        const y = e.clientY - rect.top  // y position within the element

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = ((y - centerY) / centerY) * -strength
        const rotateY = ((x - centerX) / centerX) * strength

        setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
        setTransition('none')
    }, [strength])

    const handleMouseLeave = useCallback(() => {
        setTransform(`perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`)
        setTransition('transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)')
    }, [])

    return { transform, transition, handleMouseMove, handleMouseLeave }
}
