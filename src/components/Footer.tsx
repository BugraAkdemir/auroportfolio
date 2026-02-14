import { Heart } from 'lucide-react'
import { footerData, navbarData } from '../data/content'
import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__left">
                    <a href="#" className="footer__logo">
                        <span className="navbar__logo-bracket">{navbarData.logo.start}</span>
                        {navbarData.logo.text}
                        <span className="gradient-text">/</span>
                        <span className="navbar__logo-bracket">{navbarData.logo.end}</span>
                    </a>
                    <p className="footer__copy">
                        {footerData.copyright} {footerData.credit}{' '}
                        <Heart size={14} className="footer__heart" /> and React.
                    </p>
                </div>

                <nav className="footer__nav">
                    {footerData.links.map((link) => (
                        <a key={link.href} href={link.href} className="footer__link">
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    )
}
