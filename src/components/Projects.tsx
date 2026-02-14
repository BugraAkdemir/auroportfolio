import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import { useTilt } from '../hooks/useTilt'
import { projectsData } from '../data/content'
import './Projects.css'

function ProjectCard({ project }: { project: typeof projectsData[0] }) {
    const { transform, transition, handleMouseMove, handleMouseLeave } = useTilt(20)

    return (
        <motion.article
            className="project-card glass-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: 'preserve-3d',
                transform,
                transition: transition || 'transform 0.1s ease-out',
            }}
        >
            <div
                className="project-card__image"
                style={{ background: project.image, transform: 'translateZ(20px)' }}
            >
                <div className="project-card__overlay">
                    <a href={project.live} className="project-card__action" aria-label="Live demo">
                        <ExternalLink size={18} />
                    </a>
                    <a href={project.github} className="project-card__action" aria-label="Source code">
                        <Github size={18} />
                    </a>
                </div>
            </div>
            <div className="project-card__body" style={{ transform: 'translateZ(30px)' }}>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                    {project.tags.map((tag) => (
                        <span key={tag} className="project-card__tag">{tag}</span>
                    ))}
                </div>
            </div>
        </motion.article>
    )
}

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="section__container">
                <ScrollReveal>
                    <span className="section__label">Projects</span>
                    <h2 className="section__title">Featured Work</h2>
                    <p className="section__subtitle">
                        A selection of projects I've built — from full-stack platforms to
                        developer tools.
                    </p>
                </ScrollReveal>

                <div className="projects__grid">
                    {projectsData.map((project, i) => (
                        <ScrollReveal key={project.title} delay={i * 0.1}>
                            <ProjectCard project={project} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
