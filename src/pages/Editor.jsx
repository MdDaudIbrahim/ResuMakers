import { useState } from 'react';
import { EditorLayout } from '../components/editor/EditorLayout';
import { FormSection } from '../components/editor/FormSection';
import { LivePreview } from '../components/editor/LivePreview';
import { ExperienceForm } from '../components/editor/ExperienceForm';
import { EducationForm } from '../components/editor/EducationForm';
import { SkillsForm } from '../components/editor/SkillsForm';
import { ThemeSelector } from '../components/editor/ThemeSelector';
import { SmartFillModal } from '../components/editor/SmartFillModal';
import { downloadResumeAsDocx } from '../lib/docx';

export function Editor() {
    const [activeTheme, setActiveTheme] = useState('modern');
    const [customSettings, setCustomSettings] = useState({
        color: '#2563eb',
        font: 'font-sans',
        fontSize: 'md',
        spacing: 'normal'
    });
    const [isSmartFillOpen, setIsSmartFillOpen] = useState(false);

    // Manage which section (tab) is focused
    const [activeTab, setActiveTab] = useState('content'); // 'content' or 'design'
    // We can also track open states of accordions if we want fine-grained control
    const [openSections, setOpenSections] = useState({
        theme: false,
        personal: true,
        summary: false,
        experience: false,
        education: false,
        skills: false
    });

    const [resumeData, setResumeData] = useState({
        personalInfo: {
            fullName: "John Doe",
            email: "john.doe@example.com",
            phone: "+1 234 567 890",
            title: "Software Engineer",
        },
        summary: "Passionate software engineer with 5 years of experience in React and Node.js.",
        experience: [],
        education: [],
        skills: []
    });

    const updatePersonalInfo = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: {
                ...prev.personalInfo,
                [field]: value
            }
        }));
    };

    const handleSmartFill = (profileData) => {
        setResumeData(profileData);
        setIsSmartFillOpen(false);
    };

    const toggleSection = (section) => {
        setOpenSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (tab === 'design') {
            setOpenSections(prev => ({ ...prev, theme: true, personal: false }));
        } else if (tab === 'content') {
            setOpenSections(prev => ({ ...prev, theme: false, personal: true }));
        }
    };

    return (
        <EditorLayout
            onSmartFillClick={() => setIsSmartFillOpen(true)}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            onDownloadDocx={() => downloadResumeAsDocx(resumeData)}
        >
            <div className="flex h-full">
                {/* Smart Fill Modal */}
                <SmartFillModal
                    isOpen={isSmartFillOpen}
                    onClose={() => setIsSmartFillOpen(false)}
                    onSelect={handleSmartFill}
                />

                {/* Left Panel - Editor Form */}
                <div className="w-1/2 border-r border-gray-200 bg-white overflow-y-auto no-print">
                    <div className="p-6 pb-20">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Editor</h2>

                        <FormSection
                            title="Design & Theme"
                            isOpen={openSections.theme}
                            onToggle={() => toggleSection('theme')}
                        >
                            <ThemeSelector
                                currentTheme={activeTheme}
                                onSelectTheme={setActiveTheme}
                                settings={customSettings}
                                onSettingsChange={setCustomSettings}
                            />
                        </FormSection>

                        <FormSection
                            title="Personal Information"
                            isOpen={openSections.personal}
                            onToggle={() => toggleSection('personal')}
                        >
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        value={resumeData.personalInfo.fullName}
                                        onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                                        placeholder="e.g. John Doe"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                            value={resumeData.personalInfo.title}
                                            onChange={(e) => updatePersonalInfo('title', e.target.value)}
                                            placeholder="e.g. Software Engineer"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                        <input
                                            type="email"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                            value={resumeData.personalInfo.email}
                                            onChange={(e) => updatePersonalInfo('email', e.target.value)}
                                            placeholder="e.g. john@example.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        value={resumeData.personalInfo.phone}
                                        onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                                        placeholder="e.g. +1 234 567 890"
                                    />
                                </div>
                            </div>
                        </FormSection>

                        <FormSection
                            title="Summary"
                            isOpen={openSections.summary}
                            onToggle={() => toggleSection('summary')}
                        >
                            <textarea
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-32 text-sm"
                                value={resumeData.summary}
                                onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                                placeholder="Write a professional summary..."
                            />
                        </FormSection>

                        <FormSection
                            title="Experience"
                            isOpen={openSections.experience}
                            onToggle={() => toggleSection('experience')}
                        >
                            <ExperienceForm
                                items={resumeData.experience}
                                onChange={(newItems) => setResumeData(prev => ({ ...prev, experience: newItems }))}
                            />
                        </FormSection>

                        <FormSection
                            title="Education"
                            isOpen={openSections.education}
                            onToggle={() => toggleSection('education')}
                        >
                            <EducationForm
                                items={resumeData.education}
                                onChange={(newItems) => setResumeData(prev => ({ ...prev, education: newItems }))}
                            />
                        </FormSection>

                        <FormSection
                            title="Skills"
                            isOpen={openSections.skills}
                            onToggle={() => toggleSection('skills')}
                        >
                            <SkillsForm
                                items={resumeData.skills}
                                onChange={(newItems) => setResumeData(prev => ({ ...prev, skills: newItems }))}
                            />
                        </FormSection>
                    </div>
                </div>

                {/* Right Panel - Live Preview */}
                <div className="w-1/2 bg-gray-100 p-8 overflow-y-auto flex justify-center items-start">
                    <LivePreview data={resumeData} theme={activeTheme} settings={customSettings} />
                </div>
            </div>
        </EditorLayout>
    );
}
