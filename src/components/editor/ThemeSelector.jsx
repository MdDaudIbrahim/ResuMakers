import { LayoutTemplate, Check } from 'lucide-react';

export function ThemeSelector({ currentTheme, onSelectTheme, settings, onSettingsChange }) {
    const themes = [
        { id: 'modern', name: 'Modern', color: 'bg-blue-600' },
        { id: 'professional', name: 'Professional', color: 'bg-slate-800' },
        { id: 'elegant', name: 'Elegant', color: 'bg-gray-900' },
        { id: 'minimal', name: 'Minimal', color: 'bg-gray-600' },
        { id: 'creative', name: 'Creative', color: 'bg-purple-600' },
    ];

    const colors = [
        { name: 'Blue', value: '#2563eb', class: 'bg-blue-600' },
        { name: 'Emerald', value: '#059669', class: 'bg-emerald-600' },
        { name: 'Purple', value: '#7c3aed', class: 'bg-purple-600' },
        { name: 'Rose', value: '#e11d48', class: 'bg-rose-600' },
        { name: 'Slate', value: '#0f172a', class: 'bg-slate-900' },
        { name: 'Black', value: '#000000', class: 'bg-black' },
    ];

    const fonts = [
        { name: 'Modern Sans', value: 'font-sans' },
        { name: 'Classic Serif', value: 'font-serif' },
        { name: 'Monospace', value: 'font-mono' },
    ];

    const updateSetting = (key, value) => {
        if (onSettingsChange) {
            onSettingsChange({ ...settings, [key]: value });
        }
    };

    return (
        <div className="space-y-6">
            {/* Theme Selection */}
            <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Layout & Style</label>
                <div className="grid grid-cols-3 gap-3">
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            onClick={() => onSelectTheme(theme.id)}
                            className={`relative p-2 rounded-lg border-2 transition-all duration-200 group flex flex-col items-center gap-2 ${currentTheme === theme.id
                                ? 'border-blue-600 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            <div className={`w-full aspect-[3/4] rounded shadow-sm ${theme.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                            <span className="text-xs font-medium text-gray-700">{theme.name}</span>

                            {currentTheme === theme.id && (
                                <div className="absolute top-[-8px] right-[-8px] bg-blue-600 text-white p-1 rounded-full shadow-md">
                                    <Check size={10} strokeWidth={4} />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Formatting */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Customization</label>

                {/* Colors */}
                <div>
                    <span className="text-sm text-gray-600 block mb-2">Accent Color</span>
                    <div className="flex flex-wrap gap-2">
                        {colors.map((c) => (
                            <button
                                key={c.name}
                                onClick={() => updateSetting('color', c.value)}
                                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${c.class} ${settings?.color === c.value ? 'border-gray-900 ring-2 ring-gray-200' : 'border-transparent'}`}
                                title={c.name}
                            />
                        ))}
                    </div>
                </div>

                {/* Typography & Layout */}
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <span className="text-sm text-gray-600 block mb-2">Typography</span>
                        <div className="flex gap-2">
                            {fonts.map((f) => (
                                <button
                                    key={f.name}
                                    onClick={() => updateSetting('font', f.value)}
                                    className={`flex-1 py-1.5 rounded text-xs font-medium border transition-colors ${settings?.font === f.value
                                        ? 'bg-gray-800 text-white border-gray-800'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    {f.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Font Size */}
                        <div>
                            <span className="text-sm text-gray-600 block mb-2">Text Size</span>
                            <div className="flex bg-gray-100 rounded p-1 gap-1">
                                {[
                                    { id: 'sm', label: 'A', size: 'text-xs' },
                                    { id: 'md', label: 'A', size: 'text-sm' },
                                    { id: 'lg', label: 'A', size: 'text-base' }
                                ].map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => updateSetting('fontSize', s.id)}
                                        className={`flex-1 py-1 rounded text-center font-bold transition-all ${settings?.fontSize === s.id
                                            ? 'bg-white shadow text-gray-900'
                                            : 'text-gray-400 hover:text-gray-600'
                                            } ${s.size}`}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Spacing */}
                        <div>
                            <span className="text-sm text-gray-600 block mb-2">Spacing</span>
                            <div className="flex bg-gray-100 rounded p-1 gap-1">
                                {[
                                    { id: 'compact', icon: 'Compact' },
                                    { id: 'normal', icon: 'Normal' },
                                    { id: 'spacious', icon: 'Relaxed' }
                                ].map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => updateSetting('spacing', s.id)}
                                        className={`flex-1 py-1 px-1 rounded text-[10px] font-bold uppercase transition-all ${settings?.spacing === s.id
                                            ? 'bg-white shadow text-gray-900'
                                            : 'text-gray-400 hover:text-gray-600'
                                            }`}
                                    >
                                        {s.icon}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
