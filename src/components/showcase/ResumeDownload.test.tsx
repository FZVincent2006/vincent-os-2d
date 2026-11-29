import { render, screen } from '@testing-library/react';
import App from '../../App';
import { LanguageProvider } from '../../i18n/LanguageProvider';
import ResumeDownload from './ResumeDownload';

beforeEach(() => localStorage.setItem('site.language', 'en'));

afterEach(() => {
    window.history.replaceState(null, '', '/');
    localStorage.clear();
});

test('opens the branded resume page in a new tab', () => {
    render(
        <LanguageProvider>
            <ResumeDownload />
        </LanguageProvider>,
    );

    const link = screen.getByRole('link', { name: 'Click to download my resume' });
    expect(link).toHaveAttribute('href', '/resume');
    expect(link).toHaveAttribute('target', '_blank');
});

test('previews the original PDF and offers a direct download on the resume page', () => {
    window.history.replaceState(null, '', '/resume');
    render(
        <LanguageProvider>
            <App />
        </LanguageProvider>,
    );

    const preview = screen.getByTitle('Resume preview');
    const download = screen.getByRole('link', { name: 'Download PDF' });
    expect(download).toHaveAttribute('download', 'Vincent-Fang-Resume.pdf');
    expect(preview).toHaveAttribute('src', download.getAttribute('href'));
});
