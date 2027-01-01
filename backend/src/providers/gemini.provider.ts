import { GoogleGenAI } from '@google/genai';
import type { AIProvider, ChatMessage } from '../types/ai.types.js';

const getClient = (): GoogleGenAI => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing');
  }
  return new GoogleGenAI({ apiKey });
};

export const geminiProvider: AIProvider = {
  async generate(model: string, messages: ChatMessage[]): Promise<string> {
    const ai = getClient();

    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContentStream({
      model,
      contents,
    });

    let text = '';
    for await (const chunk of response) {
      if (chunk.text) text += chunk.text;
    }
    return text;
  },
};

export default geminiProvider;