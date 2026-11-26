import React from 'react';
import liberAiRobot from '../../assets/pictures/liberai-robot.jpg';
import liberAiWatermark from '../../assets/pictures/liberai-watermark.png';
import zhenfundInternship from '../../assets/pictures/zhenfund-internship.jpeg';
import talentry from '../../assets/pictures/Talentry.jpg';
import talentryGathering from '../../assets/pictures/talentry-gathering.jpg';
import attrax from '../../assets/pictures/attrax.jpg';
import partyNights from '../../assets/pictures/party nights.jpg';
import ycChina from '../../assets/pictures/YC China.jpg';
import ResumeDownload from './ResumeDownload';
import { useLanguage } from '../../i18n/LanguageProvider';

export interface ExperienceProps {}

const Experience: React.FC<ExperienceProps> = (props) => {
    const { t } = useLanguage();
    const indieTitle = t('showcase.experience.indieTitle');
    const showIndie = indieTitle.trim() !== '';

    return (
        <div className="site-page-content">
            <ResumeDownload />

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>{t('showcase.experience.liberAi.title')}</h1>
                    </div>
                    <div style={{ ...styles.headerRow, columnGap: 16 }}>
                        <h3>{t('showcase.experience.liberAi.role')}</h3>
                        <b>
                            <p style={{ whiteSpace: 'nowrap' }}>
                                {t('showcase.experience.liberAi.date')}
                            </p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <ul>
                    <li>
                        <p>
                            <strong>
                                {t('showcase.experience.liberAi.industryLabel')}
                            </strong>{' '}
                            {t('showcase.experience.liberAi.industry')}
                        </p>
                    </li>
                    <li>
                        <p>
                            <strong>
                                {t('showcase.experience.liberAi.workflowLabel')}
                            </strong>{' '}
                            {t('showcase.experience.liberAi.workflow')}
                        </p>
                    </li>
                    <li>
                        <p>
                            <strong>
                                {t('showcase.experience.liberAi.collectionLabel')}
                            </strong>{' '}
                            {t('showcase.experience.liberAi.collection')}
                        </p>
                    </li>
                </ul>
                <div style={styles.indent}>
                    <div style={{ ...styles.talentryImage, ...styles.liberAiPhotoFrame }}>
                        <img
                            src={liberAiRobot}
                            alt={t('showcase.experience.liberAi.photoAlt')}
                            width={816}
                            height={810}
                            style={styles.liberAiPhoto}
                        />
                        <span
                            aria-hidden="true"
                            style={{
                                ...styles.liberAiWatermark,
                                backgroundImage: `url(${liberAiWatermark})`,
                            }}
                        />
                    </div>
                </div>
            </div>

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>{t('showcase.experience.internshipTitle')}</h1>
                    </div>
                    <div style={styles.headerRow}>
                        <h3>{t('showcase.experience.internshipRole')}</h3>
                        <b>
                            <p>{t('showcase.experience.internshipDate')}</p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <ul>
                    <li>
                        <p>
                            <strong>{t('showcase.experience.internshipResearchLabel')}</strong>{' '}
                            {t('showcase.experience.internshipResearch')}
                        </p>
                    </li>
                    <li>
                        <p>
                            <strong>{t('showcase.experience.internshipSupportLabel')}</strong>{' '}
                            {t('showcase.experience.internshipSupport')}
                        </p>
                    </li>
                    <li>
                        <p>
                            <strong>{t('showcase.experience.internshipAutomationLabel')}</strong>{' '}
                            {t('showcase.experience.internshipAutomation')}
                        </p>
                    </li>
                </ul>
                <div style={styles.indent}>
                    <img
                        src={zhenfundInternship}
                        style={styles.talentryImage}
                        alt="ZhenFund internship gathering"
                    />
                </div>
            </div>

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>{t('showcase.experience.pageTitle')}</h1>
                    </div>
                    <div style={styles.headerRow}>
                        <h3>{t('showcase.experience.talentryRole')}</h3>
                        <b>
                            <p>{t('showcase.experience.talentryDate')}</p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <ul>
                    <li>
                        <p>{t('showcase.experience.talentryPoint1')}</p>
                    </li>
                    <li>
                        <p>{t('showcase.experience.talentryPoint2')}</p>
                        <img
                            src={talentryGathering}
                            style={styles.talentryImage}
                            alt="Talentry group gathering"
                        />
                        <br />
                        <img
                            src={talentry}
                            style={styles.talentryImage}
                            alt="Talentry"
                        />
                    </li>
                </ul>
            </div>

            {showIndie && (
                <>
                    <div style={styles.headerContainer}>
                        <div style={styles.header}>
                            <div style={styles.headerRow}>
                                <h1>{t('showcase.experience.indieTitle')}</h1>
                                <h4>{t('showcase.experience.indieRole')}</h4>
                            </div>
                            <div style={styles.headerRow}>
                                <h3>{t('showcase.experience.indieTitle')}</h3>
                                <b>
                                    <p>{t('showcase.experience.indieDate')}</p>
                                </b>
                            </div>
                        </div>
                    </div>
                    <div className="text-block">
                        <ul>
                            <li>
                                <p>{t('showcase.experience.indiePoint1')}</p>
                            </li>
                            <li>
                                <p>{t('showcase.experience.indiePoint2')}</p>
                            </li>
                        </ul>
                    </div>
                </>
            )}

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>{t('showcase.experience.firstVentureTitle')}</h1>
                        <h4>{t('showcase.experience.firstVentureRole')}</h4>
                    </div>
                    <div style={styles.headerRow}>
                        <h3>{t('showcase.experience.firstVentureRole')}</h3>
                        <b>
                            <p>{t('showcase.experience.firstVentureDate')}</p>
                        </b>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <ul>
                    <li>
                        <p>{t('showcase.experience.firstVenturePoint')}</p>
                    </li>
                </ul>
            </div>

            <div style={styles.headerContainer}>
                <div style={styles.header}>
                    <div style={styles.headerRow}>
                        <h1>{t('showcase.experience.technicalTitle')}</h1>
                    </div>
                </div>
            </div>
            <div className="text-block">
                <h3 style={styles.indent}>
                    {t('showcase.experience.hackathonTitle')}
                </h3>
                <ul>
                    <li>
                        <p>{t('showcase.experience.hackathon1')}</p>
                    </li>
                    <li>
                        <p>{t('showcase.experience.hackathon2')}</p>
                    </li>
                    <li>
                        <p>{t('showcase.experience.hackathon3')}</p>
                    </li>
                </ul>
                <div style={styles.hackathonImageRow}>
                    <img
                        src={partyNights}
                        style={styles.hackathonImage}
                        alt="Party Nights"
                    />
                    <img
                        src={attrax}
                        style={styles.hackathonImage}
                        alt="Attrax"
                    />
                </div>
                <br />
                <h3 style={styles.indent}>
                    {t('showcase.experience.hackerTitle')}
                </h3>
                <ul>
                    <li>
                        <p>{t('showcase.experience.hackerPoint1')}</p>
                    </li>
                    <li>
                        <p>{t('showcase.experience.hackerNetworkPoint')}</p>
                    </li>
                    <li>
                        <p>{t('showcase.experience.hackerPoint2')}</p>
                        <img
                            src={ycChina}
                            style={styles.talentryImage}
                            alt="YC China"
                        />
                    </li>
                </ul>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    header: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
    },
    skillRow: {
        flex: 1,
        justifyContent: 'space-between',
    },
    skillName: {
        minWidth: 56,
    },
    skill: {
        flex: 1,
        padding: 8,
        alignItems: 'center',
    },
    progressBar: {
        flex: 1,
        background: 'red',
        marginLeft: 8,
        height: 8,
    },
    hoverLogo: {
        height: 32,
        marginBottom: 16,
    },
    headerContainer: {
        alignItems: 'flex-end',
        width: '100%',
        justifyContent: 'center',
    },
    hoverText: {
        marginBottom: 8,
    },
    indent: {
        marginLeft: 24,
    },
    headerRow: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    talentryImage: {
        width: '100%',
        maxWidth: 560,
        marginTop: 12,
    },
    liberAiPhotoFrame: {
        position: 'relative',
        isolation: 'isolate',
    },
    liberAiPhoto: {
        width: '100%',
        height: 'auto',
        filter: 'brightness(1.13)',
    },
    liberAiWatermark: {
        position: 'absolute',
        top: '4%',
        right: '4%',
        width: '15%',
        aspectRatio: '1.2',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        // The supplied mark is centered within a square with wide margins.
        backgroundSize: '260%',
        mixBlendMode: 'multiply',
        opacity: 0.65,
        pointerEvents: 'none',
    },
    hackathonImageRow: {
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
        marginTop: 12,
    },
    hackathonImage: {
        flex: 1,
        minWidth: 240,
        maxWidth: 'calc(50% - 8px)',
        width: '100%',
    },
};

export default Experience;
