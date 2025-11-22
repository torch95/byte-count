# Byte Count App

A modern, dark-mode enabled web application designed to count bytes of text input with precision. It features real-time byte counting, language-specific breakdowns, and AI-powered text optimization.

## Features

- **Real-time Byte Counting**: Instantly calculates the total byte size of your text using UTF-8 encoding.
- **Detailed Breakdown**: View separate byte counts for:
  - Korean (Hangul)
  - English
  - Symbols
  - Whitespace
- **Target Limit & Visual Feedback**: 
  - Set a custom byte limit.
  - Visualize usage with a progress bar.
  - Text exceeding the limit is automatically highlighted in red.
- **AI Integration**: 
  - Uses Google Gemini API (supporting `gemini-2.5-flash`) to intelligently shorten or rewrite text to fit within your specified limit.
- **Modern UI/UX**:
  - Clean, responsive design.
  - Built-in Dark Mode and Light Mode toggle.

## Tech Stack

- **Frontend**: React, Vite
- **Styling**: Vanilla CSS (with CSS Variables for theming)
- **AI**: Google Gemini API

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Google Gemini API Key (optional, for AI features).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/torch95/byte-count.git
   cd byte-count
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## Usage

1. **Type or Paste Text**: Use the main editor area to input your content.
2. **Set a Limit**: Enter a number in the "Target Byte Limit" input field to set a goal.
3. **Monitor Stats**: Watch the byte counters update in real-time.
4. **Use AI Recommendations**:
   - Click the "✨ Fit with AI" button.
   - Enter your Gemini API Key when prompted.
   - The app will suggest a shortened version of your text that fits within the limit.

## License

This project is open source and available under the [MIT License](LICENSE).
