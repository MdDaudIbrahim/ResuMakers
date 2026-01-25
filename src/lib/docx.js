import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';

// Generate and download resume as DOCX
export async function downloadResumeAsDocx(resumeData) {
    try {
        const { personalInfo, summary, experience, education, skills } = resumeData;

        const children = [];

        // Add Name as title
        if (personalInfo?.fullName) {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: personalInfo.fullName,
                            bold: true,
                            size: 48,
                        }),
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 100 },
                })
            );
        }

        // Add Title
        if (personalInfo?.title) {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: personalInfo.title,
                            size: 28,
                            color: '666666',
                        }),
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 100 },
                })
            );
        }

        // Add Contact Info
        const contactParts = [];
        if (personalInfo?.email) contactParts.push(personalInfo.email);
        if (personalInfo?.phone) contactParts.push(personalInfo.phone);
        if (personalInfo?.location) contactParts.push(personalInfo.location);

        if (contactParts.length > 0) {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: contactParts.join('  •  '),
                            size: 22,
                        }),
                    ],
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 300 },
                    border: {
                        bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
                    },
                })
            );
        }

        // Add Professional Summary
        if (summary) {
            children.push(
                new Paragraph({
                    text: 'PROFESSIONAL SUMMARY',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 150 },
                }),
                new Paragraph({
                    children: [new TextRun({ text: summary, size: 22 })],
                    spacing: { after: 300 },
                })
            );
        }

        // Add Experience
        if (experience && experience.length > 0) {
            children.push(
                new Paragraph({
                    text: 'EXPERIENCE',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 150 },
                })
            );

            experience.forEach((exp) => {
                children.push(
                    new Paragraph({
                        children: [
                            new TextRun({ text: exp.title || '', bold: true, size: 24 }),
                            new TextRun({ text: `\t${exp.startDate || ''} – ${exp.endDate || 'Present'}`, size: 22 }),
                        ],
                        spacing: { before: 200 },
                    })
                );

                if (exp.company || exp.location) {
                    children.push(
                        new Paragraph({
                            children: [
                                new TextRun({ text: `${exp.company || ''}${exp.location ? ', ' + exp.location : ''}`, italics: true, size: 22 }),
                            ],
                            spacing: { after: 100 },
                        })
                    );
                }

                if (exp.description) {
                    const bullets = exp.description.split('\n').filter(line => line.trim());
                    bullets.forEach((bullet) => {
                        children.push(
                            new Paragraph({
                                children: [new TextRun({ text: bullet.replace(/^[-•]\s*/, ''), size: 22 })],
                                bullet: { level: 0 },
                                spacing: { after: 50 },
                            })
                        );
                    });
                }
            });
        }

        // Add Education
        if (education && education.length > 0) {
            children.push(
                new Paragraph({
                    text: 'EDUCATION',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 150 },
                })
            );

            education.forEach((edu) => {
                children.push(
                    new Paragraph({
                        children: [
                            new TextRun({ text: edu.school || '', bold: true, size: 24 }),
                            new TextRun({ text: `\t${edu.startDate || ''} – ${edu.endDate || ''}`, size: 22 }),
                        ],
                        spacing: { before: 150 },
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: `${edu.degree || ''}${edu.field ? ' in ' + edu.field : ''}`, size: 22 }),
                        ],
                        spacing: { after: 100 },
                    })
                );
            });
        }

        // Add Skills
        if (skills && skills.length > 0) {
            children.push(
                new Paragraph({
                    text: 'SKILLS',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 300, after: 150 },
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: skills.join('  •  '), size: 22 }),
                    ],
                    spacing: { after: 200 },
                })
            );
        }

        // Create document
        const doc = new Document({
            sections: [{
                properties: {
                    page: {
                        margin: {
                            top: 720,
                            right: 720,
                            bottom: 720,
                            left: 720,
                        },
                    },
                },
                children: children,
            }],
        });

        // Generate Blob directly for browser
        const blob = await Packer.toBlob(doc);

        // Create filename
        const safeName = personalInfo?.fullName
            ? personalInfo.fullName.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_')
            : 'Resume';
        const fileName = `${safeName}_Resume.docx`;

        // Trigger download using a temporary link
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        // Cleanup
        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        }, 100);

    } catch (error) {
        console.error('Error generating DOCX:', error);
        alert('Failed to generate DOCX file: ' + error.message);
    }
}
