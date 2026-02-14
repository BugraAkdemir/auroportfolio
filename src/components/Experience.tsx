import ScrollReveal from './ScrollReveal'
import { experienceData } from '../data/content'
import './Experience.css'

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="section__container">
                <ScrollReveal>
                    <span className="section__label">Experience</span>
                    <h2 className="section__title">Where I've Worked</h2>
                    <p className="section__subtitle">
                        My professional journey through tech companies and projects.
                    </p>
                </ScrollReveal>

                <div className="timeline">
                    {experienceData.map((exp, i) => (
                        <ScrollReveal
                            key={exp.company}
                            delay={i * 0.12}
                            direction={i % 2 === 0 ? 'left' : 'right'}
                        >
                            <div className="timeline__item">
                                <div className="timeline__dot" />
                                <div className="timeline__card glass-card">
                                    <span className="timeline__period">{exp.period}</span>
                                    <h3 className="timeline__role">{exp.role}</h3>
                                    <span className="timeline__company">{exp.company}</span>
                                    <p className="timeline__desc">{exp.description}</p>
                                    <div className="timeline__tags">
                                        {exp.tags.map((tag) => (
                                            <span key={tag} className="project-card__tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
