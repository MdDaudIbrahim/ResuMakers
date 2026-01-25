import { TemplateModern } from '../templates/TemplateModern';
import { TemplateMinimal } from '../templates/TemplateMinimal';
import { TemplateCreative } from '../templates/TemplateCreative';
import { TemplateProfessional } from '../templates/TemplateProfessional';
import { TemplateElegant } from '../templates/TemplateElegant';

export function LivePreview({ data, theme = 'modern', settings }) {
    console.log('LivePreview Theme:', theme, 'Settings:', settings); // Debug logging

    return (
        <div id="resume-preview" className="bg-white shadow-2xl rounded w-[210mm] min-h-[297mm] p-[15mm] transform scale-[0.6] origin-top md:scale-[0.7] lg:scale-[0.8] xl:scale-100 transition-transform duration-500 ease-out border border-gray-200/50 overflow-hidden relative">
            {theme === 'modern' && <TemplateModern data={data} settings={settings} />}
            {theme === 'minimal' && <TemplateMinimal data={data} settings={settings} />}
            {theme === 'creative' && <TemplateCreative data={data} settings={settings} />}
            {theme === 'professional' && <TemplateProfessional data={data} settings={settings} />}
            {theme === 'elegant' && <TemplateElegant data={data} settings={settings} />}
        </div>
    );
}
