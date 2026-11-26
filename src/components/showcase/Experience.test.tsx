import { fireEvent, render, screen } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../../i18n/LanguageProvider';
import Experience from './Experience';

const ExperienceWithLanguageSwitch = () => {
    const { toggleLanguage } = useLanguage();
    return <><button onClick={toggleLanguage}>Switch language</button><Experience /></>;
};

beforeEach(() => localStorage.clear());

test('places the internship photos within their respective experience sections', () => {
    localStorage.setItem('site.language', 'zh');
    render(<LanguageProvider><Experience /></LanguageProvider>);

    const internship = screen.getByRole('heading', { level: 1, name: '真格基金实习' });
    const liberAiDescription = screen.getByText('具身数据采集体系：');
    const liberAiPhoto = screen.getByRole('img', { name: '竖起大拇指的 LiberAI 人形机器人' });
    const photo = screen.getByRole('img', { name: 'ZhenFund internship gathering' });
    const talentry = screen.getByRole('heading', { level: 1, name: 'Talentry' });
    expect(liberAiDescription.compareDocumentPosition(liberAiPhoto) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(liberAiPhoto.compareDocumentPosition(internship) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(internship.compareDocumentPosition(photo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(photo.compareDocumentPosition(talentry) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test('keeps the revised experience sections in order when switching languages', () => {
    localStorage.setItem('site.language', 'zh');
    const { container } = render(
        <LanguageProvider><ExperienceWithLanguageSwitch /></LanguageProvider>,
    );

    expect(screen.getAllByRole('heading', { level: 1 }).map(heading => heading.textContent))
        .toEqual(['LiberAI 实习', '真格基金实习', 'Talentry', '第一桶金', '技术探索']);
    expect(screen.getByRole('heading', {
        name: '数据运营工程师 & 中台实习生',
    })).toBeInTheDocument();
    expect(screen.getByText('2026.09 - 至今')).toBeInTheDocument();
    expect(screen.getByText('2026.07 - 2026.09')).toBeInTheDocument();
    expect(screen.getByText('具身行业信息平台：')).toBeInTheDocument();
    expect(screen.getByText('AI 工作流与内部工具：')).toBeInTheDocument();
    expect(screen.getByText('具身数据采集体系：')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/OpenClaw|教育背景|DeepSeek|大模型科研与前沿探索|2025.06 - 2025.08/);
    expect(screen.getByRole('heading', { name: '黑客松战绩' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '一些geek行为' })).toBeInTheDocument();
    expect(screen.getByText(/AdventureX25/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }));

    expect(screen.getAllByRole('heading', { level: 1 }).map(heading => heading.textContent))
        .toEqual([
            'LiberAI Internship', 'ZhenFund Internship', 'Talentry',
            'First Pot of Gold', 'Technical Exploration',
        ]);
    expect(screen.getByRole('heading', {
        name: 'Data Operations Engineer & Central Operations Intern',
    })).toBeInTheDocument();
    expect(screen.getByText('Sep 2026 - Present')).toBeInTheDocument();
    expect(screen.getByText('Jul 2026 - Sep 2026')).toBeInTheDocument();
    expect(screen.getByText('Embodied AI Industry Intelligence Platform —')).toBeInTheDocument();
    expect(screen.getByText('AI Workflows and Internal Tools —')).toBeInTheDocument();
    expect(screen.getByText('Embodied AI Data Collection —')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/OpenClaw|Education & Philosophy|真格基金实习|DeepSeek|LLM Research & Frontier Exploration|Jun 2025 - Aug 2025/);
    expect(screen.getByRole('heading', { name: 'Hackathon Track Record' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Some Geek Things' })).toBeInTheDocument();
    expect(screen.getByText(/AdventureX25/)).toBeInTheDocument();
});

test('adds the Talentry group photo without dropping the existing experience photos', () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);

    const groupPhoto = screen.getByRole('img', { name: 'Talentry group gathering' });
    expect(groupPhoto).toHaveAttribute('src');
    for (const name of ['Talentry', 'Party Nights', 'Attrax', 'YC China']) {
        expect(screen.getByRole('img', { name })).toBeInTheDocument();
    }
});
