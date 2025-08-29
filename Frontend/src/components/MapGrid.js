import React from 'react';

/**
 * Determines the color for a map cell based on its risk score.
 * @param {number} score - The risk score (0-100).
 * @returns {string} A hex color code.
 */
const getRiskColor = (score) => {
    if (score > 80) return '#dc2626'; // red-600
    if (score > 60) return '#f97316'; // orange-500
    if (score > 30) return '#eab308'; // yellow-500
    if (score > 1) return '#22c55e';  // green-500
    return '#334155'; // slate-700 (default)
};

const MapGrid = ({ mapData }) => {
    // Identify cells that should be highlighted as part of a patrol route
    const highRiskCells = mapData
        .filter(cell => cell.riskScore > 60)
        .sort((a, b) => b.riskScore - a.riskScore);

    const numToHighlight = Math.min(15, Math.floor(mapData.length * 0.05));
    const patrolCellIds = new Set(highRiskCells.slice(0, numToHighlight).map(cell => cell.id));

    return (
        <div id="map-grid" className="map-grid rounded-lg shadow-2xl w-full">
            {mapData.map(cell => (
                <div
                    key={cell.id}
                    className={`map-cell ${patrolCellIds.has(cell.id) ? 'patrol-route' : ''}`}
                    style={{ backgroundColor: getRiskColor(cell.riskScore) }}
                    title={`Zone ${cell.id} - Risk: ${cell.riskScore}%`}
                ></div>
            ))}
        </div>
    );
};

export default MapGrid;