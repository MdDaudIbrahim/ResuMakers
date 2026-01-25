export function TemplateMinimal({ data }) {
    return (
        <div className="space-y-6 font-serif text-gray-800">
            {/* Centered Header */}
            <header className="text-center mb-8 pb-6 border-b border-gray-200">
                <h1 className="text-3xl font-regular text-gray-900 mb-3 tracking-wide">{data.personalInfo.fullName || 'Your Name'}</h1>
                <p className="text-lg text-gray-500 italic mb-4">{data.personalInfo.title || 'Professional Title'}</p>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                    {data.personalInfo.email && (
                        <span>{data.personalInfo.email}</span>
                    )}
                    {data.personalInfo.phone && (
                        <span>{data.personalInfo.phone}</span>
                    )}
                </div>
            </header>

            {/* Summary */}
            {data.summary && (
                <section className="text-center max-w-2xl mx-auto">
                    <p className="text-gray-700 leading-relaxed italic">
                        "{data.summary}"
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience.length > 0 && (
                <section>
                    <h2 className="text-center text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-8 mt-4">Experience</h2>
                    <div className="space-y-8">
                        {data.experience.map((exp) => (
                            <div key={exp.id} className="grid grid-cols-[1fr_3fr] gap-4">
                                <div className="text-right">
                                    <div className="font-bold text-gray-900 text-sm">{exp.company}</div>
                                    <div className="text-xs text-gray-400 mt-1">{exp.startDate} – {exp.endDate}</div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800 mb-1">{exp.position}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {data.education.length > 0 && (
                <section>
                    <h2 className="text-center text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-8 mt-12">Education</h2>
                    <div className="space-y-4">
                        {data.education.map((edu) => (
                            <div key={edu.id} className="text-center">
                                <div className="font-bold text-gray-900">{edu.school}</div>
                                <div className="text-sm text-gray-600 italic mb-1">{edu.degree} in {edu.field}</div>
                                <div className="text-xs text-gray-400">{edu.startDate} – {edu.endDate}</div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills.length > 0 && (
                <section className="text-center mt-12 border-t border-gray-100 pt-8">
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
                        {data.skills.map((skill, index) => (
                            <span key={index} className="uppercase tracking-widest text-xs">
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
