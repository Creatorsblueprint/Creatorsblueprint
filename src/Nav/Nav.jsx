import { useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Nav.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from '../context/LanguageContext.jsx';

// Links to the other language's homepage when there is one, so it can be followed and indexed.
function LangSwitch({ href, hrefLang, onToggle, className, title, children }) {
    if (href) {
        return (
            <a
                href={href}
                hrefLang={hrefLang}
                className={className}
                title={title}
                onClick={(e) => { e.preventDefault(); onToggle(); }}
            >
                {children}
            </a>
        );
    }
    return <button type="button" className={className} title={title} onClick={onToggle}>{children}</button>;
}

function Nav() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { lang, otherLang, toggleLanguage, langSwitchHref, homePath, t } = useLanguage();

    const handleNavCTAClick = (type, e) => {
        if (e) e.preventDefault();
        if (window.fbq) {
            window.fbq('track', 'InitiateCheckout', {
                content_name: 'Start Free Trial',
                content_category: 'SaaS Signup Start',
                section: `Navbar ${type}`
            });
        }
        if (window.gtag) {
            window.gtag('event', 'begin_checkout', {
                event_category: 'SaaS Signup Start',
                event_label: `Navbar ${type}`,
                value: 0
            });
        }
        setTimeout(() => {
            window.location.href = 'https://cbstudio.me';
        }, 150);
    };

    const handleScrollTo = (id, e) => {
        if (e) e.preventDefault();
        setMobileMenuOpen(false);
        if (location.pathname === homePath) {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        } else {
            navigate(homePath);
            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            }, 300);
        }
    };

    return (
        <motion.nav 
            className={styles.navWrapper}
            aria-label="Main"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.navContainer}>
                <a
                    href={homePath}
                    className={styles.logo}
                    aria-label="Creators Blueprint home"
                    onClick={(e) => { e.preventDefault(); navigate(homePath); }}
                >
                    <img src="/Images/CB_Logos/logo_new_black.png" alt="Creators Blueprint" width="176" height="38" />
                </a>
                
                <div className={styles.links}>
                    <a href={`${homePath}#spotlight`} className={styles.linkItem} onClick={(e) => handleScrollTo('spotlight', e)}>{t.nav.creatorStories}</a>
                    <a href={`${homePath}#features`} className={styles.linkItem} onClick={(e) => handleScrollTo('features', e)}>{t.nav.features}</a>
                    <a href={`${homePath}#how-it-works`} className={styles.linkItem} onClick={(e) => handleScrollTo('how-it-works', e)}>{t.nav.howItWorks}</a>
                    <a href={`${homePath}#pricing`} className={styles.linkItem} onClick={(e) => handleScrollTo('pricing', e)}>{t.nav.pricing}</a>
                </div>
                
                <div className={styles.navActionRight}>
                    <LangSwitch href={langSwitchHref} hrefLang={otherLang} onToggle={toggleLanguage} className={styles.langToggleBtn} title="Switch Language">
                        <span className={lang === 'en' ? styles.langActive : ''}>EN</span>
                        <span className={styles.langDivider}>|</span>
                        <span className={lang === 'ar' ? styles.langActive : ''}>العربية</span>
                    </LangSwitch>

                    <a href="https://cbstudio.me/login" className={styles.loginLink}>{t.nav.logIn}</a>
                    <a
                        href="https://cbstudio.me"
                        onClick={(e) => handleNavCTAClick('Desktop', e)}
                        className={styles.ctaButton}
                    >
                        {t.nav.startFreeTrial}
                    </a>
                </div>

                {/* Mobile-only: lang toggle always visible beside hamburger */}
                <LangSwitch href={langSwitchHref} hrefLang={otherLang} onToggle={toggleLanguage} className={styles.mobileLangPill} title="Switch Language">
                    <span className={lang === 'en' ? styles.langActive : ''}>EN</span>
                    <span className={styles.langDivider}>|</span>
                    <span className={lang === 'ar' ? styles.langActive : ''}>AR</span>
                </LangSwitch>

                <div 
                    className={styles.mobileMenuToggle}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    role="button"
                    tabIndex={0}
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileMenuOpen}
                >
                    <i className={mobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
                </div>

                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div 
                            className={styles.mobileMenu}
                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <a href={`${homePath}#spotlight`} className={styles.mobileLink} onClick={(e) => handleScrollTo('spotlight', e)}>{t.nav.creatorStories}</a>
                            <a href={`${homePath}#features`} className={styles.mobileLink} onClick={(e) => handleScrollTo('features', e)}>{t.nav.features}</a>
                            <a href={`${homePath}#how-it-works`} className={styles.mobileLink} onClick={(e) => handleScrollTo('how-it-works', e)}>{t.nav.howItWorks}</a>
                            <a href={`${homePath}#pricing`} className={styles.mobileLink} onClick={(e) => handleScrollTo('pricing', e)}>{t.nav.pricing}</a>
                            
                            <LangSwitch href={langSwitchHref} hrefLang={otherLang} onToggle={toggleLanguage} className={styles.mobileLangToggleBtn} title="Switch Language">
                                <span className={lang === 'en' ? styles.langActive : ''}>EN</span>
                                <span className={styles.langDivider}>|</span>
                                <span className={lang === 'ar' ? styles.langActive : ''}>العربية</span>
                            </LangSwitch>

                            <a href="https://cbstudio.me/login" className={styles.mobileLoginLink}>{t.nav.logIn}</a>
                            <a
                                href="https://cbstudio.me"
                                className={styles.mobileCtaButton}
                                onClick={(e) => {
                                    setMobileMenuOpen(false);
                                    handleNavCTAClick('Mobile', e);
                                }}
                            >
                                {t.nav.startFreeTrial}
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
}

export default Nav;