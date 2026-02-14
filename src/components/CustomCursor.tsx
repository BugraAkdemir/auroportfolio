import { useEffect, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
    const [pos, setPos] = useState({ x: 0, y: 0 })
    const [hovered, setHovered] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
        if (isTouchDevice) return

        const move = (e: MouseEvent) => {
            setPos({ x: e.clientX, y: e.clientY })
            if (!visible) setVisible(true)
        }

        const addHover = () => setHovered(true)
        const removeHover = () => setHovered(false)

        window.addEventListener('mousemove', move)

        const hoverables = document.querySelectorAll('a, button, .glass-card, input, textarea')
        hoverables.forEach((el) => {
            el.addEventListener('mouseenter', addHover)
            el.addEventListener('mouseleave', removeHover)
        })

        return () => {
            window.removeEventListener('mousemove', move)
            hoverables.forEach((el) => {
                el.removeEventListener('mouseenter', addHover)
                el.removeEventListener('mouseleave', removeHover)
            })
        }
    }, [visible])

    if (!visible) return null

    return (
        <>
            <div
                className={`cursor-dot ${hovered ? 'cursor-dot--hover' : ''}`}
                style={{ left: pos.x, top: pos.y }}
            />
            <div
                className={`cursor-ring ${hovered ? 'cursor-ring--hover' : ''}`}
                style={{ left: pos.x, top: pos.y }}
            />
        </>
    )
}
