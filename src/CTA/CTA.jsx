import { useState } from 'react';
import styles from './CTA.module.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const SIGNUP_URL = 'https://cbstudio.me/signup';

// Store handles are lowercase letters, numbers, dots, dashes and underscores.
const cleanHandle = (value) => value.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30);

// Closing section: the visitor types the link they want and goes straight to sign-up with it.
export default function CTA() {
    const { t } = useLanguage();
    const [handle, setHandle] = useState('');

    const signupHref = handle ? `${SIGNUP_URL}?username=${encodeURIComponent(handle)}` : SIGNUP_URL;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (window.fbq) {
            window.fbq('track', 'Lead', { content_name: 'Claim Creator Store', handle, section: 'Closing Claim Section' });
            window.fbq('track', 'InitiateCheckout', { content_name: 'Claim Creator Store', handle, section: 'Closing Claim Section' });
        }
        if (window.gtag) {
            window.gtag('event', 'generate_lead', { event_category: 'Closing Handle Claim', event_label: handle || '(empty)' });
            window.gtag('event', 'begin_checkout', { event_category: 'SaaS Signup Start', event_label: 'Closing Claim Section', value: 0 });
        }
        setTimeout(() => {
            window.location.href = signupHref;
        }, 150);
    };

    return (
        <section className={styles.claimSection} id="claim" aria-labelledby="claim-title">
            <div className={styles.claimInner}>
                <h2 id="claim-title" className={styles.claimTitle}>{t.claim.title}</h2>
                <p className={styles.claimSub}>{t.claim.subtitle}</p>

                <form className={styles.claimForm} action={SIGNUP_URL} method="get" onSubmit={handleSubmit}>
                    {/* The whole pill is the label, so clicking anywhere on it puts the cursor in the field. */}
                    <label htmlFor="claim-handle" className={styles.urlField} dir="ltr">
                        <span className={styles.visuallyHidden}>{t.claim.fieldLabel}</span>
                        <span className={styles.urlDomain} aria-hidden="true">cbstudio.me/</span>
                        <input
                            id="claim-handle"
                            name="username"
                            className={styles.urlInput}
                            type="text"
                            inputMode="url"
                            autoComplete="off"
                            autoCapitalize="none"
                            spellCheck="false"
                            placeholder={t.claim.placeholder}
                            value={handle}
                            onChange={(e) => setHandle(cleanHandle(e.target.value))}
                        />
                    </label>

                    <div className={styles.claimActions}>
                        <button type="submit" className={styles.claimButton}>{t.claim.button}</button>
                        <p className={styles.signIn}>
                            {t.claim.signInPrompt}{' '}
                            <a href="https://cbstudio.me/login">{t.claim.signInLink}</a>
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
