import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getPeakSunHours = async (city: string, country: string): Promise<number> => {
  if (!apiKey) return 5.5; // Fallback if no key

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `What is the annual average peak sun hours per day for ${city}, ${country}? Return ONLY the number (e.g., 5.5). Do not write any text.`,
    });
    
    const text = response.text?.trim();
    const hours = parseFloat(text || '');
    
    if (isNaN(hours)) return 5.5;
    return hours;
  } catch (error) {
    console.error("Error fetching sun hours:", error);
    return 5.5; // Safe default
  }
};

export const getRecommendations = async (dailyWh: number, city: string): Promise<string> => {
  if (!apiKey) return "يرجى إضافة مفتاح API للحصول على توصيات ذكية.";

  try {
    const prompt = `
      Context: A user is sizing a solar panel system.
      Data: 
      - Total Daily Consumption: ${dailyWh} Watt-hours.
      - Location: ${city}.
      
      Task: Provide a short, bulleted list (max 3 points) of technical recommendations in Arabic. Focus on cable thickness, battery type suitable for this load, and maintenance.
      Output: Arabic text only.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "لا توجد توصيات متاحة حالياً.";
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    return "حدث خطأ أثناء جلب التوصيات.";
  }
};