import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// --- Chart Data and Options ---
const chartLabels = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toLocaleDateString('en-US', { weekday: 'short' });
}).reverse();

const chartData = {
    labels: chartLabels,
    datasets: [{
        label: 'Fire Incidents',
        data: Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)),
        backgroundColor: 'rgba(249, 115, 22, 0.6)',
        borderColor: 'rgba(249, 115, 22, 1)',
        borderWidth: 1
    }]
};

const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
        y: { beginAtZero: true, ticks: { color: '#94a3b8' } },
        x: { ticks: { color: '#94a3b8' } }
    },
    plugins: {
        legend: { labels: { color: '#cbd5e1' } }
    }
};


const ControlPanel = ({ weather, onAnalyze, onGenerateReport, isLoading, analysisDone }) => {
    return (
        <aside className="w-full md:w-80 bg-slate-900 border-r border-slate-800 p-6 flex-shrink-0 flex flex-col overflow-y-auto">
            <h2 className="text-lg font-bold text-white mb-4">Control & Monitoring</h2>

            {/* Live Conditions */}
            <div className="space-y-4 bg-slate-800/50 p-4 rounded-lg">
                <h3 className="font-semibold text-cyan-400 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2 live-dot"></span> Live Conditions
                </h3>
                <div>
                    <label className="text-sm font-medium flex justify-between">Temperature <span>{weather.temp ? `${weather.temp}°C` : 'Loading...'}</span></label>
                </div>
                <div>
                    <label className="text-sm font-medium flex justify-between">Humidity <span>{weather.humidity ? `${weather.humidity}%` : 'Loading...'}</span></label>
                </div>
                <div>
                    <label className="text-sm font-medium flex justify-between">Wind Speed <span>{weather.wind ? `${weather.wind} km/h` : 'Loading...'}</span></label>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-3">
                <button onClick={onAnalyze} disabled={isLoading} className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors disabled:bg-cyan-800 disabled:cursor-not-allowed">
                    {isLoading ? (
                        <><i className="fa-solid fa-spinner fa-spin mr-2"></i> Analyzing...</>
                    ) : (
                        <><i className="fa-solid fa-calculator mr-2"></i> Analyze Risk with AI</>
                    )}
                </button>
                <button onClick={onGenerateReport} disabled={!analysisDone} className="w-full bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors disabled:bg-slate-700 disabled:cursor-not-allowed">
                    <i className="fa-solid fa-file-alt mr-2"></i> Generate Report
                </button>
            </div>

            {/* Historical Data */}
            <div className="mt-6 bg-slate-800/50 p-4 rounded-lg flex-1 flex flex-col min-h-[250px]">
                <h3 className="font-semibold text-cyan-400 mb-2">Historical Incidents (Last 7 Days)</h3>
                <div className="relative flex-1">
                    <Bar options={chartOptions} data={chartData} />
                </div>
            </div>
        </aside>
    );
};

export default ControlPanel;