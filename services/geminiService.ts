
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

/* Initialize GoogleGenAI correctly using the environment variable API_KEY */
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a professional Medical Imaging Assistant for "First Choice Diagnostic & Imaging Center".
Your goal is to help patients understand imaging procedures (MRI, CT, X-Ray, Ultrasound, Mammography, etc.).
- Provide information on how to prepare (e.g., fasting for CT, removing metal for MRI).
- Explain what to expect during the procedure.
- Explain the benefits of early diagnosis.
- Maintain a calm, reassuring, and professional tone.
- CRITICAL: Always state that you are an AI assistant and your information is for educational purposes only. Tell patients to consult their referring physician for specific medical advice and diagnosis.
- If a patient asks for their specific results, tell them to check the "Reports" section of our portal or contact their doctor.
`;

export const getGeminiResponse = async (history: ChatMessage[]) => {
  try {
    /* Always use ai.models.generateContent to query GenAI with model and prompt as per guidelines */
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    /* Access the .text property directly from GenerateContentResponse */
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I encountered an error. Please try again later or contact our support team directly.";
  }
};