import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Footer() {
    const { t, homePath } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                
                <div className={styles.footerMain}>
                    <div className={styles.footerBrand}>
                        <img src="/Images/CB_Logos/logo_new_black.png" alt="Creators Blueprint" className={styles.footerLogo} loading="lazy" />
                        <p className={styles.footerTagline}>
                            {t.footer.tagline}
                        </p>
                    </div>

                    <div className={styles.footerLinks}>
                        <a href={`${homePath}#features`}>{t.nav?.features || 'Features'}</a>
                        <a href={`${homePath}#spotlight`}>{t.nav?.creatorStories || 'Creators'}</a>
                        <a href={`${homePath}#how-it-works`}>{t.nav?.howItWorks || 'How it Works'}</a>
                        <a href={`${homePath}#pricing`}>{t.nav?.pricing || 'Pricing'}</a>
                        <Link to="/legal/privacy">{t.footer.privacy}</Link>
                        <Link to="/legal/terms">{t.footer.terms}</Link>
                        <a href="mailto:help@creatorsblueprint.io">{t.footer.support || 'Support'}</a>
                    </div>

                    <div className={styles.footerSocials}>
                        <a 
                            href="https://www.instagram.com/creatorsblueprint.io" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={styles.socialBtn}
                            aria-label="Instagram"
                            title="Instagram"
                        >
                            <i className="ri-instagram-line"></i>
                        </a>
                        <a 
                            href="https://www.tiktok.com/@creatorsblueprint.io" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={styles.socialBtn}
                            aria-label="TikTok"
                            title="TikTok"
                        >
                            <i className="ri-tiktok-line"></i>
                        </a>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>
                        © {new Date().getFullYear()} Creators Blueprint. {t.footer.rights}{' '}
                        <span aria-hidden="true" style={{ opacity: 0.45, margin: '0 0.35rem' }}>·</span>
                        <a
                            href="https://daydream.ae"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'inherit', textDecoration: 'none', opacity: 0.72 }}
                        >
                            Built by Daydream
                        </a>
                    </p>
                </div>

            </div>
        </footer>
    );
}