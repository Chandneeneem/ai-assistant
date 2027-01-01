
// import { GoogleGenAI } from '@google/genai';

// const gemini = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
// });

// export default gemini;

import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing from backend .env');
}

const gemini = new GoogleGenAI({
    apiKey,
});

export default gemini;
