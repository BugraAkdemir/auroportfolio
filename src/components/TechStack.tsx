import ScrollReveal from './ScrollReveal'
import { techStackData } from '../data/content'
import './TechStack.css'

export default function TechStack() {
    return (
        <section className="section" id="tech">
            <div className="section__container">
                <ScrollReveal>
                    <span className="section__label">Tech Stack</span>
                    <h2 className="section__title">Tools & Technologies</h2>
                    <p className="section__subtitle">
                        My go-to technologies and tools for building modern applications.
                    </p>
                </ScrollReveal>

                <div className="tech__grid">
                    {techStackData.map((cat, ci) => (
                        <ScrollReveal key={cat.name} delay={ci * 0.15}>
                            <div className="tech__category glass-card">
                                <h3 className="tech__category-title">{cat.name}</h3>
                                <div className="tech__skills">
                                    {cat.skills.map((skill, si) => (
                                        <ScrollReveal key={skill.name} delay={ci * 0.15 + si * 0.05}>
                                            <div className="tech__skill">
                                                <div className="tech__skill-header">
                                                    <span className="tech__skill-name">{skill.name}</span>
                                                    <span className="tech__skill-level">{skill.level}%</span>
                                                </div>
                                                <div className="tech__bar">
                                                    <div
                                                        className="tech__bar-fill"
                                                        style={{ width: `${skill.level}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </ScrollReveal>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
