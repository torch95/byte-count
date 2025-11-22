
/**
 * Calls the Gemini API to shorten text to fit within a byte limit.
 * @param {string} text - The original text.
 * @param {number} limit - The target byte limit.
 * @param {string} apiKey - The user's API key.
 * @returns {Promise<string>} - The suggested text.
 */
export const suggestEdits = async (text, limit, apiKey) => {
    if (!apiKey) {
        throw new Error("API Key is required");
    }

    const prompt = `
    Please rewrite the following text to be under ${limit} bytes in UTF-8 encoding.
    Maintain the original meaning and tone as much as possible.
    Only return the rewritten text, nothing else.
    
    Text:
    ${text}
  `;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to fetch from Gemini API');
        }

        const data = await response.json();
        const suggestedText = data.candidates[0].content.parts[0].text;
        return suggestedText.trim();
    } catch (error) {
        console.error("AI Service Error:", error);
        throw error;
    }
};
