import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function POST(req: NextRequest) {
  try {
    const { images } = await req.json(); // Array of base64 images

    if (!images || images.length === 0) {
      return NextResponse.json({ error: "Brak zdjęć do analizy" }, { status: 400 });
    }

    const prompt = `Analizuj te zdjęcia lodówki/zamrażarki/szafki. 
    1. Wymień wszystkie zidentyfikowane produkty spożywcze (po polsku).
    2. Zasugeruj 3-5 podstawowych produktów sypkich/bazowych (np. ryż, makaron, kasza, mąka), których NIE widać na zdjęciach, a które mogłyby być w szafce i pomóc w ugotowaniu czegoś (Cabinet Prompt).
    
    Zwróć odpowiedź WYŁĄCZNIE w formacie JSON z polami "items" (produkty ze zdjęć) i "cabinetQuestions" (krótkie pytania o bazę, np. "Czy masz ryż/makaron?").`;

    // Format for Gemini SDK
    const imageParts = images.map((b64: string) => {
      const base64Data = b64.split(',')[1] || b64;
      return {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      };
    });

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    console.log("AI Response:", text);

    // Parse JSON
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const jsonResult = JSON.parse(cleanedText);

    return NextResponse.json(jsonResult);
  } catch (error: any) {
    console.error("Scan error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
