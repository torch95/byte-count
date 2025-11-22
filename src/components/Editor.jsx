import React, { useState, useRef, useEffect } from 'react';
import { getByteCount } from '../utils/byteCounter';
import './Editor.css';

const Editor = ({ text, setText, limit }) => {
    const textareaRef = useRef(null);
    const backdropRef = useRef(null);

    const handleScroll = () => {
        if (backdropRef.current && textareaRef.current) {
            backdropRef.current.scrollTop = textareaRef.current.scrollTop;
            backdropRef.current.scrollLeft = textareaRef.current.scrollLeft;
        }
    };

    const renderHighlightedText = () => {
        if (!limit || limit <= 0) return text;

        // We need to find the split point where bytes exceed limit
        // This is a bit expensive to do on every render for long text, but for this app it's likely fine.
        // Optimization: Binary search or iterative check?
        // Iterative check is O(N) where N is length.

        let currentBytes = 0;
        let splitIndex = text.length;

        for (let i = 0; i < text.length; i++) {
            const charBytes = getByteCount(text[i]);
            if (currentBytes + charBytes > limit) {
                splitIndex = i;
                break;
            }
            currentBytes += charBytes;
        }

        const safeText = text.slice(0, splitIndex);
        const overText = text.slice(splitIndex);

        return (
            <>
                <span>{safeText}</span>
                <span className="highlight-over">{overText}</span>
            </>
        );
    };

    return (
        <div className="editor-container">
            <div className="backdrop" ref={backdropRef}>
                <div className="highlights">
                    {renderHighlightedText()}
                    {/* Add a trailing space to fix scrolling/sizing issues if text ends with newline */}
                    <br />
                </div>
            </div>
            <textarea
                ref={textareaRef}
                className="editor-textarea"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onScroll={handleScroll}
                placeholder="Start typing..."
                spellCheck="false"
            />
        </div>
    );
};

export default Editor;
