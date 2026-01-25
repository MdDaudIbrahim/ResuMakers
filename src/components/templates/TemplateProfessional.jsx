import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export function TemplateProfessional({ data, settings }) {
    const { personalInfo, summary, experience, education, skills } = data;
    const primaryColor = settings?.color || '#0f172a';
    const font = settings?.font || 'font-sans';
    const fontSize = settings?.fontSize || 'md';
    const spacing = settings?.spacing || 'normal';

    // Configuration Map
    const config = {
        headings: {
            sm: 'text-2xl',
            md: 'text-4xl',
            lg: 'text-5xl'
        },
        subHeadings: {
            sm: 'text-sm',
            md: 'text-xl',
            lg: 'text-2xl'
        },
        sectionTitles: {
            sm: 'text-xs',
            md: 'text-sm',
            lg: 'text-base'
        },
        body: {
            sm: 'text-xs',
            md: 'text-sm',
            lg: 'text-base'
        },
        smallText: {
            sm: 'text-[10px]',
            md: 'text-xs',
            lg: 'text-sm'
        },
        layout: {
            compact: {
                sidebarWidth: 'w-[60mm]',
                sidebarPad: 'p-5',
                mainPad: 'p-5 pt-8',
                gap: 'gap-2',
                mbSection: 'mb-6',
                mbItem: 'mb-1',
                spaceY: 'space-y-4'
            },
            normal: {
                sidebarWidth: 'w-[70mm]',
                sidebarPad: 'p-8',
                mainPad: 'p-8 pt-10',
                gap: 'gap-3',
                mbSection: 'mb-8',
                mbItem: 'mb-2',
                spaceY: 'space-y-8'
            },
            spacious: {
                sidebarWidth: 'w-[80mm]',
                sidebarPad: 'p-10',
                mainPad: 'p-10 pt-12',
                gap: 'gap-4',
                mbSection: 'mb-10',
                mbItem: 'mb-3',
                spaceY: 'space-y-10'
            }
        }
    };

    const S = config.layout[spacing];
    const T = {
        h1: config.headings[fontSize],
        h2: config.subHeadings[fontSize],
        section: config.sectionTitles[fontSize],
        p: config.body[fontSize],
        small: config.smallText[fontSize]
    };

    return (
        <div className={`p-0 max-w-[210mm] mx-auto bg-white min-h-[297mm] flex ${font}`}>
            {/* Sidebar Left */}
            <aside className={`${S.sidebarWidth} bg-gray-50 min-h-full border-r border-gray-200 ${S.sidebarPad} flex flex-col`}>
                {/* Contact Info */}
                <div className={`${S.mbSection} space-y-3 ${T.p} text-gray-600`}>
                    {personalInfo.email && (
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded bg-white shadow-sm" style={{ color: primaryColor }}>
                                <Mail size={14} />
                            </div>
                            <span className="truncate">{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded bg-white shadow-sm" style={{ color: primaryColor }}>
                                <Phone size={14} />
                            </div>
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {(personalInfo.location || personalInfo.address) && (
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded bg-white shadow-sm" style={{ color: primaryColor }}>
                                <MapPin size={14} />
                            </div>
                            <span>{personalInfo.location || personalInfo.address}</span>
                        </div>
                    )}
                </div>

                {/* Education */}
                {education?.length > 0 && (
                    <div className={S.mbSection}>
                        <h3 className={`font-bold text-gray-900 uppercase tracking-wider ${T.section} mb-4 pb-1 border-b border-gray-200`}>
                            Education
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu, i) => (
                                <div key={i}>
                                    <div className={`font-bold text-gray-800 ${T.p}`}>{edu.degree}</div>
                                    <div className={`${T.small} text-gray-600 mb-1`}>{edu.school}</div>
                                    <div className="text-[10px] text-gray-400">{edu.startDate} – {edu.endDate}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Skills */}
                {skills?.length > 0 && (
                    <div>
                        <h3 className={`font-bold text-gray-900 uppercase tracking-wider ${T.section} mb-4 pb-1 border-b border-gray-200`}>
                            Skills & Expertise
                        </h3>
                        <div className="space-y-2">
                            {skills.map((skill, index) => (
                                <div key={index} className={`bg-white px-3 py-2 rounded shadow-sm ${T.small} text-gray-700 border border-gray-100 border-l-4`} style={{ borderLeftColor: primaryColor }}>
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </aside>

            {/* Main Content Right */}
            <main className={`flex-1 ${S.mainPad}`}>
                {/* Header Name */}
                <div className={S.mbSection}>
                    <h1 className={`${T.h1} font-bold text-gray-900 ${S.mbItem} leading-none`} style={{ color: primaryColor }}>
                        {personalInfo.fullName}
                    </h1>
                    <p className={`${T.h2} text-gray-500 font-medium tracking-wide`}>
                        {personalInfo.title}
                    </p>
                </div>

                {/* Summary */}
                {summary && (
                    <div className={S.mbSection}>
                        <h2 className={`flex items-center ${S.gap} font-bold text-gray-900 uppercase tracking-widest ${T.section} mb-4`}>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                            Profile
                        </h2>
                        <p className={`text-gray-600 leading-relaxed ${T.p}`}>
                            {summary}
                        </p>
                    </div>
                )}

                {/* Experience */}
                {experience?.length > 0 && (
                    <div>
                        <h2 className={`flex items-center ${S.gap} font-bold text-gray-900 uppercase tracking-widest ${T.section} mb-6`}>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryColor }}></span>
                            Experience
                        </h2>
                        <div className={`${S.spaceY} relative`}>
                            {/* Vertical Line */}
                            <div className="absolute left-[3px] top-2 bottom-2 w-0.5 bg-gray-100"></div>

                            {experience.map((job, i) => (
                                <div key={i} className="relative pl-6">
                                    {/* Dot on line */}
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full border-2 border-white box-content" style={{ backgroundColor: primaryColor }}></div>

                                    <div className={`flex justify-between items-baseline ${S.mbItem}`}>
                                        <h3 className={`font-bold ${T.header} text-gray-800`}>{job.position}</h3>
                                        <span className="text-[10px] font-bold px-2 py-1 bg-gray-100 rounded text-gray-600">
                                            {job.startDate} – {job.endDate}
                                        </span>
                                    </div>
                                    <div className={`${T.small} font-semibold mb-2 flex items-center gap-2`} style={{ color: primaryColor }}>
                                        {job.company}
                                        <span className="text-gray-300">•</span>
                                        <span className="text-gray-400 font-normal">{job.location}</span>
                                    </div>
                                    <p className={`${T.p} text-gray-600 leading-relaxed whitespace-pre-line`}>
                                        {job.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
