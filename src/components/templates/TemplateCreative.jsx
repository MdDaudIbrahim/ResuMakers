export function TemplateCreative({ data }) {
    return (
        <div className="grid grid-cols-[3fr_7fr] h-full min-h-[inherit] -m-[15mm]">
            {/* Sidebar */}
            <div className="bg-slate-900 text-white p-[10mm] pt-[15mm] space-y-8">
                <div>
                    <h1 className="text-3xl font-bold leading-tight mb-2 text-blue-400">{data.personalInfo.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-slate-400 font-medium">{data.personalInfo.title || 'Professional Title'}</p>
                </div>

                <div className="space-y-4 text-sm text-slate-300">
                    {data.personalInfo.email && (
                        <div className="break-all">{data.personalInfo.email}</div>
                    )}
                    {data.personalInfo.phone && (
                        <div>{data.personalInfo.phone}</div>
                    )}
                </div>

                {/* Skills render in Sidebar */}
                {data.skills.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Skills</h2>
                        <div className="space-y-2 text-sm text-slate-300">
                            {data.skills.map((skill, index) => (
                                <div key={index} className="flex px-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 mr-2 shrink-0" />
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Social / Other info placeholder */}
            </div>

            {/* Main Content */}
            <div className="bg-white p-[10mm] pt-[15mm] space-y-8">
                {/* Summary */}
                {data.summary && (
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                            <span className="w-8 h-1 bg-blue-500 rounded-full" />
                            Profile
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            {data.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {data.experience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-blue-500 rounded-full" />
                            Experience
                        </h2>
                        <div className="space-y-6">
                            {data.experience.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l-2 border-slate-100">
                                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-200 border-2 border-white box-content" />
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-slate-800 text-lg">{exp.position}</h3>
                                    </div>
                                    <div className="text-sm font-semibold text-blue-600 mb-2">{exp.company} • {exp.startDate} – {exp.endDate}</div>
                                    <p className="text-sm text-slate-600 leading-relaxed">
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
                        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-blue-500 rounded-full" />
                            Education
                        </h2>
                        <div className="space-y-4">
                            {data.education.map((edu) => (
                                <div key={edu.id}>
                                    <h3 className="font-bold text-slate-800">{edu.school}</h3>
                                    <div className="text-sm text-slate-600 mb-1">{edu.degree} in {edu.field}</div>
                                    <div className="text-xs text-slate-400 font-bold uppercase">{edu.startDate} – {edu.endDate}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
