import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const apiKey = import.meta.env.VITE_API_KEY;
const ai = new GoogleGenAI({ apiKey });
const model = "gemini-3-flash-preview";

const run = async (prompt) => {
  const config = {
    thinkingConfig: {
      thinkingLevel: ThinkingLevel.HIGH,
    },
  };

  const contents = [
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

  let resultText = "";
  for await (const chunk of response) {
    resultText += chunk?.text ?? "";
  }

  return resultText;
}

export default run;