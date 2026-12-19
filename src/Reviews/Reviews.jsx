import { useLanguage } from '../context/LanguageContext.jsx';
import styles from './Reviews.module.css';

const TEXT_REVIEWS = [
    { key: 'hajira',   name: 'Hajira Khan',         handle: '@hajrakhaaainn',      initials: 'HK', gradient: 'linear-gradient(135deg, #1D4ED8, #3B82F6)' },
    { key: 'sena',     name: 'Sena Bayram',          handle: '@dubaiwithsena',      initials: 'SB', gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)' },
    { key: 'caroline', name: 'Caroline Labouchere',  handle: '@carolinelabouchere', initials: 'CL', gradient: 'linear-gradient(135deg, #10B981, #34D399)' },
    { key: 'rena',     name: 'Rena Sibaei',          handle: '@rena_sibaei',        initials: 'RS', gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)' },
];

const UGC_REELS = [
    { href: 'https://www.instagram.com/reel/DbBVIRVS5jZ/', src: '/Images/ugc/ugc_creator1.webp', name: 'Rena Sibaei',         handle: '@rena_sibaei',   alt: 'Rena Sibaei Video Screenshot' },
    { href: 'https://www.instagram.com/reel/DbH351LIT-7/', src: '/Images/ugc/ugc_creator3.webp', name: 'Sena Bayram',         handle: '@dubaiwithsena', alt: 'Sena Bayram Video Screenshot' },
];

function TextFeedbackCard({ review, text, isMobileCarousel }) {
    return (
        <div className={`${styles.feedbackCard} ${isMobileCarousel ? styles.carouselCardEqual : ''}`}>
            <div className={styles.cardTopRow}>
                <div className={styles.cardStars}>★★★★★</div>
                <div className={styles.quoteBadge}><i className="ri-double-quotes-r"></i></div>
            </div>
            <p className={styles.feedbackText}>{text}</p>
            <div className={styles.feedbackHeader}>
                <div className={styles.avatarCircle} style={{ background: review.gradient }}>{review.initials}</div>
                <div className={styles.feedbackAuthor}>
                    <strong>{review.name} <i className={`ri-checkbox-circle-fill ${styles.verifiedIcon}`}></i></strong>
                    <span>{review.handle}</span>
                </div>
            </div>
        </div>
    );
}

function UGCReelCard({ reel, isMobileCarousel }) {
    return (
        <a href={reel.href} target="_blank" rel="noopener noreferrer" className={`${styles.ugcReelFrameCard} ${isMobileCarousel ? styles.carouselCardEqual : ''}`}>
            <div className={styles.playButtonOverlay}><i className="ri-play-fill"></i></div>
            <img src={reel.src} alt={reel.alt} className={styles.ugcScreenshotImg} loading="lazy" decoding="async" />
            <div className={styles.reelOverlayFooter}>
                <div className={styles.reelCreatorInfo}>
                    <strong>{reel.name} <i className={`ri-checkbox-circle-fill ${styles.verifiedIconOnDark}`}></i></strong>
                    <span>{reel.handle}</span>
                </div>
            </div>
        </a>
    );
}

export default function Reviews() {
    const { t } = useLanguage();

    const mobileItems = [
        { type: 'text', review: TEXT_REVIEWS[0], key: 'hajira' },
        { type: 'reel', reel: UGC_REELS[0] },
        { type: 'text', review: TEXT_REVIEWS[1], key: 'sena' },
        { type: 'reel', reel: UGC_REELS[1] },
        { type: 'text', review: TEXT_REVIEWS[2], key: 'caroline' },
        { type: 'text', review: TEXT_REVIEWS[3], key: 'rena' },
    ];

    return (
        <section className={styles.reviewsSection} id="reviews">
            <div className={styles.reviewsContainer}>
                <div className={styles.reviewsHeader}>
                    <h2 className={styles.sectionTitle}>{t.reviews.title} 👀</h2>
                    <p className={styles.sectionSubtitle}>{t.reviews.subtitle}</p>
                </div>

                {/* Desktop 3-column masonry grid */}
                <div className={`${styles.mixedGrid} ${styles.desktopOnly}`}>
                    <div className={styles.gridCol}>
                        <TextFeedbackCard review={TEXT_REVIEWS[0]} text={t.reviews.items?.hajira} />
                        <UGCReelCard reel={UGC_REELS[0]} />
                    </div>
                    <div className={styles.gridCol}>
                        <TextFeedbackCard review={TEXT_REVIEWS[1]} text={t.reviews.items?.sena} />
                        <UGCReelCard reel={UGC_REELS[1]} />
                    </div>
                    <div className={styles.gridCol}>
                        <TextFeedbackCard review={TEXT_REVIEWS[2]} text={t.reviews.items?.caroline} />
                        <TextFeedbackCard review={TEXT_REVIEWS[3]} text={t.reviews.items?.rena} />
                    </div>
                </div>

                {/* Mobile Full-Bleed Horizontal Carousel (Not enclosed in container) */}
                <div className={styles.mobileOnly}>
                    <div className={styles.mobileCarouselTrack}>
                        {mobileItems.map((item, idx) => (
                            <div key={idx} className={styles.mobileCarouselSlide}>
                                {item.type === 'text' ? (
                                    <TextFeedbackCard 
                                        review={item.review} 
                                        text={t.reviews.items?.[item.key]} 
                                        isMobileCarousel 
                                    />
                                ) : (
                                    <UGCReelCard 
                                        reel={item.reel} 
                                        isMobileCarousel 
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}


