export function TemplateModern({ data }) {
    return (
        <div className="space-y-8 font-sans text-gray-800">
            {/* Resume Header */}
            <header className="mb-8 border-b-2 border-gray-800 pb-6">
                <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-tight mb-2">{data.personalInfo.fullName || 'Your Name'}</h1>
                <p className="text-xl text-gray-600 font-medium mb-4">{data.personalInfo.title || 'Professional Title'}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    {data.personalInfo.email && (
                        <span>{data.personalInfo.email}</span>
                    )}
                    {data.personalInfo.phone && (
                        <>
                            <span className="text-gray-300">•</span>
                            <span>{data.personalInfo.phone}</span>
                        </>
                    )}
                </div>
            </header>

            {/* Resume Content */}
            <div className="space-y-8">
                {/* Summary */}
                {data.summary && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1">Professional Summary</h2>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            {data.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {data.experience.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-200 pb-1">Experience</h2>
                        <div className="space-y-6">
                            {data.experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900">{exp.position}</h3>
                                        <span className="text-sm text-gray-500 font-medium">{exp.startDate} – {exp.endDate}</span>
                                    </div>
                                    <div className="text-sm text-gray-600 font-semibold mb-2">{exp.company}, {exp.location}</div>
                                    <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {data.education.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-200 pb-1">Education</h2>
                        <div className="space-y-4">
                            {data.education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                        <span className="text-sm text-gray-500 font-medium">{edu.startDate} – {edu.endDate}</span>
                                    </div>
                                    <div className="text-sm text-gray-700">{edu.degree} in {edu.field}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {data.skills.length > 0 && (
                    <section>
                        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1">Skills</h2>
                        <div className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-gray-700">
                            {data.skills.map((skill, index) => (
                                <span key={index} className="bg-gray-100 px-2 py-1 rounded">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
