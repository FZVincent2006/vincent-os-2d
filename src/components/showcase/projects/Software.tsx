import React from 'react';
import recruitingAssistantPreview from '../../../assets/pictures/projects/software/recruiting-jd-assistant.png';
import talentSignalPreview from '../../../assets/pictures/projects/software/talent-signal-editor.png';
import { useLanguage } from '../../../i18n/LanguageProvider';

export interface SoftwareProjectsProps {}

const TALENT_SIGNAL_URL =
    'https://fzvincent2006.github.io/talent-signal-longform-editor/zhenfund-editor.html';

const previewStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    height: 'auto',
    marginTop: 12,
};

const SoftwareProjects: React.FC<SoftwareProjectsProps> = (props) => {
    const { t } = useLanguage();

    return (
        <div className="site-page-content">
            <h1>{t('showcase.projects.softwarePageTitle')}</h1>
            <h3>{t('showcase.projects.softwarePageSubtitle')}</h3>
            <br />
            <div className="text-block">
                <h2>{t('showcase.projects.productivityToolsTitle')}</h2>
                <ol>
                    <li style={{ marginBottom: 32 }}>
                        <p>
                            <a href={TALENT_SIGNAL_URL} target="_blank" rel="noreferrer">
                                {t('showcase.projects.talentSignalEditorTitle')}
                            </a>
                        </p>
                        <p style={{ marginTop: 8 }}>
                            {t('showcase.projects.talentSignalEditorDescription')}
                        </p>
                        <img
                            src={talentSignalPreview}
                            alt={t('showcase.projects.talentSignalEditorPreview')}
                            width={1920}
                            height={1128}
                            style={previewStyle}
                        />
                    </li>
                    <li>
                        <p>
                            <strong>{t('showcase.projects.recruitingAssistantTitle')}</strong>
                        </p>
                        <p style={{ marginTop: 8 }}>
                            {t('showcase.projects.recruitingAssistantDescription')}
                        </p>
                        <img
                            src={recruitingAssistantPreview}
                            alt={t('showcase.projects.recruitingAssistantPreview')}
                            width={782}
                            height={1690}
                            style={{ ...previewStyle, maxWidth: 391 }}
                        />
                    </li>
                </ol>
            </div>
        </div>
    );
};

export default SoftwareProjects;
