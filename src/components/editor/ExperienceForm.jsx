import { Trash2, Plus } from 'lucide-react';
import { Button } from '../ui/Button';

export function ExperienceForm({ items, onChange }) {
    const addItem = () => {
        onChange([
            ...items,
            {
                id: crypto.randomUUID(),
                company: '',
                position: '',
                location: '',
                startDate: '',
                endDate: '',
                description: ''
            }
        ]);
    };

    const updateItem = (id, field, value) => {
        onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const removeItem = (id) => {
        onChange(items.filter(item => item.id !== id));
    };

    return (
        <div className="space-y-6">
            {items.map((item, index) => (
                <div key={item.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative group">
                    <button
                        onClick={() => removeItem(item.id)}
                        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Item"
                    >
                        <Trash2 size={16} />
                    </button>

                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Experience {index + 1}</h4>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Company</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                value={item.company}
                                onChange={(e) => updateItem(item.id, 'company', e.target.value)}
                                placeholder="Google"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Position</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                value={item.position}
                                onChange={(e) => updateItem(item.id, 'position', e.target.value)}
                                placeholder="Software Engineer"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Start Date</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                value={item.startDate}
                                onChange={(e) => updateItem(item.id, 'startDate', e.target.value)}
                                placeholder="MM/YYYY"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">End Date</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                value={item.endDate}
                                onChange={(e) => updateItem(item.id, 'endDate', e.target.value)}
                                placeholder="Present"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none min-h-[80px]"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                            placeholder="Key responsibilities and achievements..."
                        />
                    </div>
                </div>
            ))}

            <Button variant="outline" size="sm" onClick={addItem} className="w-full border-dashed border-gray-300 text-gray-500 hover:text-blue-600 hover:border-blue-400">
                <Plus size={16} className="mr-2" />
                Add Experience
            </Button>
        </div>
    );
}
