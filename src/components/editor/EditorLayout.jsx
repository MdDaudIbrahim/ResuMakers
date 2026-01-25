import { Home, PenTool, Printer, LayoutTemplate, Sparkles, ChevronLeft, Download } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';
import { printResume } from '../../lib/print';
import { downloadResumeAsDocx } from '../../lib/docx';
import { Logo } from '../Logo';

export function EditorLayout(props) {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans overflow-hidden">
            {/* Top Navigation Bar */}
            <header className="no-print bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="scale-90 origin-left">
                        <Logo />
                    </div>
                    <div className="h-6 w-px bg-gray-200" />
                    <h1
                        onClick={() => navigate('/')}
                        className="text-lg font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
                    >
                        Resume Editor
                    </h1>
                    <span className="text-xs text-gray-400 font-medium hidden sm:inline-block">/ Untitled Resume</span>
                </div>

                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        className="hidden sm:flex items-center gap-2 text-gray-600 border-gray-200"
                        onClick={props.onSmartFillClick}
                    >
                        <Sparkles size={16} className="text-yellow-500" />
                        <span>Smart Fill</span>
                    </Button>

                    <div className="h-6 w-px bg-gray-200 hidden sm:block" />

                    <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                        <button
                            onClick={() => props.onTabChange && props.onTabChange('content')}
                            className={`p-1.5 rounded shadow-sm transition-all ${props.activeTab === 'content' ? 'bg-white text-gray-900 shadow' : 'text-gray-500 hover:text-gray-900'}`}
                            title="Edit Content"
                        >
                            <PenTool size={16} />
                        </button>
                        <button
                            onClick={() => props.onTabChange && props.onTabChange('design')}
                            className={`p-1.5 rounded shadow-sm transition-all ${props.activeTab === 'design' ? 'bg-white text-gray-900 shadow' : 'text-gray-500 hover:text-gray-900'}`}
                            title="Design & Theme"
                        >
                            <LayoutTemplate size={16} />
                        </button>
                    </div>

                    <Button
                        variant="primary"
                        size="sm"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white border-none flex items-center gap-2 shadow-emerald-500/20"
                        onClick={() => printResume()}
                    >
                        <Printer size={16} />
                        <span className="hidden sm:inline">Print</span>
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2 text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={() => props.onDownloadDocx && props.onDownloadDocx()}
                    >
                        <Download size={16} />
                        <span className="hidden sm:inline">.docx</span>
                    </Button>
                </div>
            </header>

            {/* Main Editor Area */}
            <main className="flex-grow overflow-hidden relative">
                {props.children}
            </main>
        </div>
    );
}
