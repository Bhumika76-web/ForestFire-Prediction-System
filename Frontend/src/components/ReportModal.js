import React from 'react';

const ReportModal = ({ isOpen, onClose, content }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl border border-slate-700 animate-fade-in">
                <header className="p-4 border-b border-slate-700 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">Daily Fire Risk Assessment Report</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl leading-none">&times;</button>
                </header>
                <pre className="p-6 text-sm whitespace-pre-wrap overflow-y-auto max-h-[70vh] font-mono">
                    {content}
                </pre>
            </div>
        </div>
    );
};

export default ReportModal;
