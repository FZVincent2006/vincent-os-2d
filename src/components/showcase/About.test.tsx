import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../../i18n/LanguageProvider';
import About from './About';

beforeEach(() => localStorage.clear());

test.each([
    {
        language: 'zh',
        firstStory: '第一桶金',
        aiStory: '关于AI',
        removed: /剃光头发|打破任何系统的密钥|这段经历让我发现|在过去的几个月里/,
        oldSection: '关于我',
        future: '未来',
        intro: '在 LiberAI 和真格基金实习过，同时运营着社区 Talentry',
    },
    {
        language: 'en',
        firstStory: 'First Pot of Gold',
        aiStory: 'About AI',
        removed: /shaved my head|master keys to breaking any system|This experience made me realize|Over the past few months/,
        oldSection: 'About Me',
        future: 'Future',
        intro: "I've interned at LiberAI and ZhenFund and run a community called Talentry",
    },
])('renders the revised About sections in $language without removed stories', ({ language, firstStory, aiStory, removed, oldSection, future, intro }) => {
    localStorage.setItem('site.language', language);
    const { container } = render(<LanguageProvider><About /></LanguageProvider>);

    expect(screen.getByRole('heading', { name: firstStory })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: aiStory })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: oldSection })).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(removed);
    expect(screen.getByRole('heading', { name: future })).toBeInTheDocument();
    expect(screen.getByText(intro, { exact: false })).toBeInTheDocument();

    expect(screen.queryByRole('img', { name: 'N1' })).not.toBeInTheDocument();
    expect(screen.queryByText('Figure 3:')).not.toBeInTheDocument();
    for (const name of ['珠峰', '纳木错']) {
        expect(screen.getByRole('img', { name })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: '15070654315@163.com' }))
        .toHaveAttribute('href', 'mailto:15070654315@163.com');
});
