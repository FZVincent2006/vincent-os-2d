import { useEffect } from 'react';
import resume from '../../assets/resume/fz.pdf';
import { useLanguage } from '../../i18n/LanguageProvider';

const ResumePreview = () => {
    const { t } = useLanguage();

    useEffect(() => {
        const previousTitle = document.title;
        document.title = t('showcase.windowTitle');
        return () => {
            document.title = previousTitle;
        };
    }, [t]);

    return (
        <main style={styles.page}>
            <p style={styles.actions}>
                <a href={resume} download="Vincent-Fang-Resume.pdf">
                    {t('showcase.resume.downloadPdf')}
                </a>
            </p>
            <iframe
                title={t('showcase.resume.preview')}
                src={resume}
                style={styles.preview}
            />
        </main>
    );
};

const styles: StyleSheetCSS = {
    page: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%',
    },
    actions: {
        padding: '8px 16px',
        textAlign: 'right',
    },
    preview: {
        border: 0,
        width: '100%',
        flex: 1,
    },
};

export default ResumePreview;
