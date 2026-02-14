import { useState, FormEvent } from 'react'
import ScrollReveal from './ScrollReveal'
import { Send, Mail, MapPin } from 'lucide-react'
import { contactData } from '../data/content'
import './Contact.css'

export default function Contact() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
    }

    return (
        <section className="section" id="contact">
            <div className="section__container">
                <ScrollReveal>
                    <span className="section__label">Contact</span>
                    <h2 className="section__title">Let's Work Together</h2>
                    <p className="section__subtitle">
                        Have a project in mind? Let's create something amazing.
                    </p>
                </ScrollReveal>

                <div className="contact__grid">
                    <ScrollReveal delay={0.1} className="contact__info">
                        <div className="contact__info-item">
                            <div className="contact__info-icon">
                                <Mail size={20} />
                            </div>
                            <div>
                                <span className="contact__info-label">Email</span>
                                <a href={`mailto:${contactData.email}`} className="contact__info-value">
                                    {contactData.email}
                                </a>
                            </div>
                        </div>

                        <div className="contact__info-item">
                            <div className="contact__info-icon">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <span className="contact__info-label">Location</span>
                                <span className="contact__info-value">{contactData.location}</span>
                            </div>
                        </div>

                        <div className="contact__socials">
                            {contactData.socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="contact__social"
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <form className="contact__form glass-card" onSubmit={handleSubmit}>
                            <div className="contact__form-row">
                                <div className="contact__field">
                                    <label htmlFor="name" className="contact__label">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="contact__input"
                                        placeholder="Bugra Akdemir"
                                        required
                                    />
                                </div>
                                <div className="contact__field">
                                    <label htmlFor="email" className="contact__label">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="contact__input"
                                        placeholder="bugraakdemir@gmail.com"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="contact__field">
                                <label htmlFor="message" className="contact__label">Message</label>
                                <textarea
                                    id="message"
                                    className="contact__input contact__textarea"
                                    placeholder="Tell me about your project..."
                                    rows={5}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn--primary contact__submit">
                                {submitted ? 'Sent! ✓' : (
                                    <>
                                        Send Message
                                        <Send size={16} />
                                    </>
                                )}
                            </button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
