import ScrollReveal from './ScrollReveal'
import { aboutData } from '../data/content'
import './About.css'

export default function About() {
    return (
        <section className="section" id="about">
            <div className="section__container">
                <ScrollReveal>
                    <span className="section__label">About Me</span>
                </ScrollReveal>

                <div className="about__grid">
                    <ScrollReveal className="about__text" delay={0.1}>
                        <h2 className="section__title">
                            {aboutData.title}
                            <span className="gradient-text"> {aboutData.titleHighlight}</span>
                        </h2>
                        {aboutData.description.map((paragraph, index) => (
                            <p key={index} className="about__description">
                                {paragraph}
                            </p>
                        ))}
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="about__stats">
                            {aboutData.stats.map((stat) => (
                                <div key={stat.label} className="about__stat glass-card">
                                    <div className="about__stat-icon">{stat.icon}</div>
                                    <span className="about__stat-value">{stat.value}</span>
                                    <span className="about__stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
