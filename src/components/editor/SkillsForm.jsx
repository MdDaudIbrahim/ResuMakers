import { X, Plus } from 'lucide-react';
import { useState } from 'react';

export function SkillsForm({ items, onChange }) {
    const [inputValue, setInputValue] = useState('');

    const addSkill = (e) => {
        if (e.key === 'Enter' && inputValue.trim()) {
            e.preventDefault();
            if (!items.includes(inputValue.trim())) {
                onChange([...items, inputValue.trim()]);
            }
            setInputValue('');
        }
    };

    const removeSkill = (skillToRemove) => {
        onChange(items.filter(skill => skill !== skillToRemove));
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-4">
                {items.map((skill, index) => (
                    <span key={index} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-100">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="hover:text-blue-900">
                            <X size={14} />
                        </button>
                    </span>
                ))}
            </div>

            <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Add Skills (Press Enter)</label>
                <input
                    type="text"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={addSkill}
                    placeholder="e.g. React, Node.js, Leadership"
                />
            </div>
            <p className="text-xs text-gray-500">Tip: List soft skills and hard skills separately for better organization.</p>
        </div>
    );
}
