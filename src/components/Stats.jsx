import React from 'react';
import './Stats.css';

const Stats = ({ stats, limit }) => {
    const { total, korean, english, symbols, whitespace, other } = stats;

    const percentage = limit > 0 ? Math.min((total / limit) * 100, 100) : 0;
    const isOverLimit = limit > 0 && total > limit;

    return (
        <div className="stats-container">
            <div className="main-stat">
                <div className="byte-display">
                    <span className={`total-bytes ${isOverLimit ? 'over-limit' : ''}`}>
                        {total.toLocaleString()}
                    </span>
                    <span className="unit">bytes</span>
                    {limit > 0 && (
                        <span className="limit-display"> / {limit.toLocaleString()}</span>
                    )}
                </div>
                {limit > 0 && (
                    <div className="progress-bar-container">
                        <div
                            className={`progress-bar ${isOverLimit ? 'over' : ''}`}
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                )}
            </div>

            <div className="detailed-stats">
                <div className="stat-item">
                    <span className="stat-label">Korean</span>
                    <span className="stat-value">{korean.toLocaleString()} B</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">English</span>
                    <span className="stat-value">{english.toLocaleString()} B</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Symbols</span>
                    <span className="stat-value">{symbols.toLocaleString()} B</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Whitespace</span>
                    <span className="stat-value">{whitespace.toLocaleString()} B</span>
                </div>
            </div>
        </div>
    );
};

export default Stats;
