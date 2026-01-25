import { X, Sparkles, Briefcase, TrendingUp, DollarSign, Code, PieChart } from 'lucide-react';
import { dummyProfiles } from '../../data/dummyProfiles';

const RoleIcon = ({ id }) => {
    switch (id) {
        case 'software-engineer': return <Code size={24} className="text-blue-600" />;
        case 'product-manager': return <TrendingUp size={24} className="text-purple-600" />;
        case 'investment-banker': return <DollarSign size={24} className="text-emerald-600" />;
        case 'marketing-director': return <PieChart size={24} className="text-pink-600" />;
        default: return <Briefcase size={24} className="text-gray-600" />;
    }
};

const LevelBadge = ({ level }) => {
    const colors = {
        'Senior': 'bg-blue-100 text-blue-700 border-blue-200',
        'Mid-Senior': 'bg-purple-100 text-purple-700 border-purple-200',
        'Professional': 'bg-emerald-100 text-emerald-700 border-emerald-200',
        'Executive': 'bg-pink-100 text-pink-700 border-pink-200',
    };
    return (
        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${colors[level] || 'bg-gray-100 text-gray-600'}`}>
            {level}
        </span>
    );
};

export function SmartFillModal({ isOpen, onClose, onSelect }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border border-white/20">
                {/* Premium Header */}
                <div className="p-8 border-b border-gray-100 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/10">
                                    <Sparkles size={24} className="text-yellow-400" />
                                </div>
                                <h2 className="text-2xl font-bold tracking-tight">AI Smart Autofill</h2>
                            </div>
                            <p className="text-gray-300 max-w-lg text-sm leading-relaxed">
                                Select a top-tier professional profile to instantly populate your resume with industry-standard metrics, strong action verbs, and optimal formatting.
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-all backdrop-blur-sm"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="p-8 overflow-y-auto bg-gray-50/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {dummyProfiles.map((profile) => (
                            <button
                                key={profile.id}
                                onClick={() => onSelect(profile.data)}
                                className="group relative bg-white rounded-xl p-6 text-left border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-gray-200 group-hover:bg-blue-500 transition-colors"></div>
                                <div className="flex justify-between items-start mb-4 pl-2">
                                    <div className="p-3 rounded-xl bg-gray-50 group-hover:bg-blue-50 transition-colors">
                                        <RoleIcon id={profile.id} />
                                    </div>
                                    <LevelBadge level={profile.level} />
                                </div>

                                <div className="pl-2">
                                    <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-blue-600 transition-colors">{profile.title}</h3>
                                    <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wide">Perfect for {profile.id.replace('-', ' ')} roles</p>
                                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                                        {profile.description}
                                    </p>
                                </div>

                                <div className="mt-4 pl-2 flex items-center gap-2 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                    <span>Apply Profile</span>
                                    <Sparkles size={12} />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-200 bg-white text-center text-xs text-gray-400 font-medium">
                    This action will overwrite your current inputs. Use <span className="text-gray-600 font-bold">undo</span> if available or save your work first.
                </div>
            </div>
        </div>
    );
}
