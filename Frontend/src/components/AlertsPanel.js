
import React from 'react';
import NotificationManager from './NotificationManager';

const AlertsPanel = ({ mapData, analysisDone }) => {
    const highRiskCells = mapData
        .filter(cell => cell.riskScore > 60)
        .sort((a, b) => b.riskScore - a.riskScore);

    const topAlerts = highRiskCells.slice(0, 10);

    const renderAlerts = () => {
        if (!analysisDone) {
            return <p className="text-slate-400 text-sm text-center h-full flex items-center justify-center">Run AI analysis to generate alerts.</p>;
        }
        if (topAlerts.length === 0) {
            return <p className="text-slate-400 text-sm text-center h-full flex items-center justify-center">No high-risk alerts at present.</p>;
        }
        return topAlerts.map(cell => {
            const riskLevel = cell.riskScore > 80 ? 'Very High' : 'High';
            const color = cell.riskScore > 80 ? 'text-red-400' : 'text-orange-400';
            return (
                <div key={cell.id} className="p-2 bg-slate-700/50 rounded-md text-sm">
                    <div className={`font-bold ${color}`}>{riskLevel} Risk: Zone {cell.id}</div>
                    <div className="text-xs text-slate-400">Cause: High-risk vegetation ({cell.vegetation}) & weather.</div>
                </div>
            );
        });
    };

    return (
        <aside className="w-full md:w-96 bg-slate-900 border-l border-slate-800 p-6 flex-shrink-0 flex flex-col overflow-y-auto">
            <h2 className="text-lg font-bold text-white mb-4">AI-Generated Alerts & Patrol Routes</h2>
            <div className="space-y-3 bg-slate-800/50 p-4 rounded-lg flex-1">
                {renderAlerts()}
            </div>
            <div className="mt-6 bg-slate-800/50 p-4 rounded-lg">
                <h3 className="font-semibold text-cyan-400 mb-2">Risk Legend (ML Prediction %)</h3>
                <div className="grid grid-cols-2 gap-1 text-sm">
                    <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-green-500 mr-2"></div> Low (&lt;30%)</div>
                    <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-yellow-500 mr-2"></div> Moderate (30-60%)</div>
                    <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-orange-500 mr-2"></div> High (60-80%)</div>
                    <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-red-600 mr-2"></div> Very High (&gt;80%)</div>
                    <div className="flex items-center col-span-2"><div className="w-4 h-4 rounded-sm border-2 border-yellow-300 mr-2"></div> Priority Patrol Zone</div>
                </div>
            </div>
            
            {/* --- ADD THIS SECTION --- */}
            <NotificationManager />
            {/* ------------------------- */}

        </aside>
    );
};

export default AlertsPanel;