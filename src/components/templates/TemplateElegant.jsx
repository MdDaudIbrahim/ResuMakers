import React from 'react';



export function TemplateElegant({ data, settings }) {
    const { personalInfo, summary, experience, education, skills } = data;
    const primaryColor = settings?.color || '#1a1a1a';
    const font = settings?.font || 'font-serif';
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
                mainPad: 'p-6',
                mbSection: 'mb-4',
                mbHeader: 'mb-4',
                spaceY: 'space-y-4'
            },
            normal: {
                mainPad: 'p-10',
                mbSection: 'mb-8',
                mbHeader: 'mb-8',
                spaceY: 'space-y-6'
            },
            spacious: {
                mainPad: 'p-14',
                mbSection: 'mb-12',
                mbHeader: 'mb-12',
                spaceY: 'space-y-8'
            }
        }
    };

    const S = config.layout[spacing];
    const T = {
        h1: config.headings[fontSize],
        h2: config.subHeadings[fontSize],
        p: config.body[fontSize],
        small: config.smallText[fontSize]
    };

    return (
        <div className={`${S.mainPad} max-w-[210mm] mx-auto bg-white min-h-[297mm] text-gray-800 ${font === 'font-sans' ? 'font-sans' : 'font-serif'}`}>
            {/* Header */}
            <header className={`border-b-2 border-gray-900 pb-6 ${S.mbHeader} text-center`}>
                <h1 className={`${T.h1} font-bold tracking-tight uppercase mb-2`} style={{ color: primaryColor }}>
                    {personalInfo.fullName}
                </h1>
                <p className={`${T.h2} text-xl text-gray-600 mb-4 font-light italic`}>{personalInfo.title}</p>

                <div className={`flex flex-wrap justify-center gap-4 ${T.small} text-gray-500 font-sans`}>
                    {personalInfo.email && <span className="flex items-center gap-1">{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-1">• {personalInfo.phone}</span>}
                    {personalInfo.location && <span className="flex items-center gap-1">• {personalInfo.location}</span>}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <section className={S.mbSection}>
                    <h2 className={`${T.h2} font-bold uppercase tracking-widest mb-3 border-b border-gray-200 pb-1`} style={{ color: primaryColor }}>
                        Professional Profile
                    </h2>
                    <p className={`${T.p} text-gray-700 leading-relaxed text-justify`}>
                        {summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {experience?.length > 0 && (
                <section className={S.mbSection}>
                    <h2 className={`${T.h2} font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1`} style={{ color: primaryColor }}>
                        Work Experience
                    </h2>
                    <div className={S.spaceY}>
                        {experience.map((job, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className={`font-bold ${T.p} text-lg`}>{job.position}</h3>
                                    <span className={`${T.small} text-gray-500 font-sans`}>{job.startDate} – {job.endDate}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className={`${T.p} text-gray-700 italic font-medium`}>{job.company}</span>
                                    <span className="text-xs text-gray-400 font-sans uppercase">{job.location}</span>
                                </div>
                                <p className={`${T.p} text-gray-700 leading-relaxed whitespace-pre-line pl-2 border-l-2 border-gray-100`}>
                                    {job.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education?.length > 0 && (
                <section className={S.mbSection}>
                    <h2 className={`${T.h2} font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1`} style={{ color: primaryColor }}>
                        Education
                    </h2>
                    <div className="space-y-4">
                        {education.map((edu, i) => (
                            <div key={i} className="flex justify-between items-start">
                                <div>
                                    <h3 className={`font-bold ${T.p}`}>{edu.school}</h3>
                                    <p className={`text-gray-700 ${T.p}`}>{edu.degree} in {edu.field}</p>
                                </div>
                                <span className={`${T.small} text-gray-500 font-sans`}>{edu.startDate} – {edu.endDate}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills?.length > 0 && (
                <section>
                    <h2 className={`${T.h2} font-bold uppercase tracking-widest mb-4 border-b border-gray-200 pb-1`} style={{ color: primaryColor }}>
                        Core Competencies
                    </h2>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {skills.map((skill, index) => (
                            <span key={index} className={`text-gray-700 relative pl-4 ${T.p}`}>
                                <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
