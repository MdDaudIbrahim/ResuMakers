import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FormSection({ title, children, isOpen, onToggle }) {
    const [internalExpanded, setInternalExpanded] = useState(isOpen || false);

    // Use controlled state (isOpen) if onToggle is provided, otherwise internal state
    const isExpanded = onToggle ? isOpen : internalExpanded;

    const handleToggle = () => {
        if (onToggle) {
            onToggle();
        } else {
            setInternalExpanded(!internalExpanded);
        }
    };

    return (
        <div className="border border-gray-200 rounded-xl mb-4 overflow-hidden bg-white shadow-sm transition-all duration-300 hover:shadow-md">
            <button
                onClick={handleToggle}
                className="w-full flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors text-left"
            >
                <span className="font-semibold text-gray-800 flex items-center gap-2">
                    {title}
                </span>
                {isExpanded ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
            </button>

            <div
                className={`transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="p-5 border-t border-gray-100">
                    {children}
                </div>
            </div>
        </div>
    );
}
