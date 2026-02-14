import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReducedMotion) return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animationId: number
        let particles: Particle[] = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        resize()
        window.addEventListener('resize', resize)

        class Particle {
            x: number
            y: number
            vx: number
            vy: number
            size: number
            opacity: number

            constructor(w: number, h: number) {
                this.x = Math.random() * w
                this.y = Math.random() * h
                this.vx = (Math.random() - 0.5) * 0.3
                this.vy = (Math.random() - 0.5) * 0.3
                this.size = Math.random() * 1.5 + 0.5
                this.opacity = Math.random() * 0.3 + 0.1
            }

            update(w: number, h: number) {
                this.x += this.vx
                this.y += this.vy
                if (this.x < 0 || this.x > w) this.vx *= -1
                if (this.y < 0 || this.y > h) this.vy *= -1
            }

            draw(c: CanvasRenderingContext2D) {
                c.beginPath()
                c.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                c.fillStyle = `rgba(245, 158, 11, ${this.opacity})`
                c.fill()
            }
        }

        const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 80)
        particles = Array.from({ length: count }, () => new Particle(canvas.width, canvas.height))

        const drawLines = (c: CanvasRenderingContext2D) => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x
                    const dy = particles[i].y - particles[j].y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < 120) {
                        c.beginPath()
                        c.strokeStyle = `rgba(245, 158, 11, ${0.06 * (1 - dist / 120)})`
                        c.lineWidth = 0.5
                        c.moveTo(particles[i].x, particles[i].y)
                        c.lineTo(particles[j].x, particles[j].y)
                        c.stroke()
                    }
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            particles.forEach((p) => {
                p.update(canvas.width, canvas.height)
                p.draw(ctx)
            })
            drawLines(ctx)
            animationId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', resize)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    )
}
