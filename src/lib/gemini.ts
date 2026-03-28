import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export const scannerModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface ScanResult {
  items: string[];
  cabinetQuestions: string[];
}

export const scanFridgeImages = async (base64Images: string[]): Promise<ScanResult> => {
  const prompt = `Analizuj te zdjęcia lodówki/zamrażarki/szafki. 
  1. Wymień wszystkie zidentyfikowane produkty spożywcze (po polsku).
  2. Zasugeruj 3-5 podstawowych produktów sypkich/bazowych (np. ryż, makaron, kasza, mąka), których NIE widac na zdjęciach, a które mogłyby być w szafce i pomóc w ugotowaniu czegoś (Cabinet Prompt).
  
  Zwróć odpowiedź WYŁĄCZNIE w formacie JSON:
  {
    "items": ["produkt1", "produkt2"],
    "cabinetQuestions": ["Czy masz ryż?", "Masz może makaron?"]
  }`;

  const imageParts = base64Images.map((b64) => ({
    inlineData: {
      data: b64.split(',')[1] || b64, // remove prefix if present
      mimeType: "image/jpeg",
    },
  }));

  const result = await scannerModel.generateContent([prompt, ...imageParts]);
  const response = await result.response;
  const text = response.text();
  
  try {
    // Basic cleanup of markdown-style JSON if necessary
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (e) {
    console.error("Failed to parse AI response:", text);
    return { items: [], cabinetQuestions: [] };
  }
};
