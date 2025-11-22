import React, { useState } from 'react';
import './ControlPanel.css';

const ControlPanel = ({ limit, setLimit, onAiRecommend, isAiLoading }) => {
    const [apiKey, setApiKey] = useState('');
    const [showApiInput, setShowApiInput] = useState(false);

    const handleRecommend = () => {
        if (!apiKey && !showApiInput) {
            setShowApiInput(true);
            return;
        }
        onAiRecommend(apiKey);
    };

    return (
        <div className="control-panel">
            <div className="control-group">
                <label htmlFor="byte-limit">Target Byte Limit</label>
                <input
                    id="byte-limit"
                    type="number"
                    value={limit || ''}
                    onChange={(e) => setLimit(Number(e.target.value))}
                    placeholder="No limit"
                    className="limit-input"
                />
            </div>

            <div className="ai-section">
                {showApiInput && (
                    <input
                        type="password"
                        placeholder="Enter Gemini API Key"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        className="api-input"
                    />
                )}
                <button
                    className="ai-button"
                    onClick={handleRecommend}
                    disabled={isAiLoading}
                >
                    {isAiLoading ? 'Thinking...' : '✨ Fit with AI'}
                </button>
            </div>
        </div>
    );
};

export default ControlPanel;
