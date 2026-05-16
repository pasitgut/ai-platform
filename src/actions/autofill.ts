"use server";

import { promptFrameworks } from "@/data/prompt-frameworks";
import { z } from "zod";

// Define schema for Gemini API Response
const GeminiResponseSchema = z.object({
  candidates: z.array(
    z.object({
      content: z.object({
        parts: z.array(
          z.object({
            text: z.string(),
          })
        ),
      }),
      finishReason: z.string().optional(),
    })
  ),
});

export type AutofillResult = Record<string, string>;

export async function generateAutofill(idea: string, frameworkId: string): Promise<AutofillResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  const framework = promptFrameworks.find((f) => f.id === frameworkId);

  if (!framework) {
    throw new Error("Framework not found");
  }

  // If no API key, return a mock response for demonstration
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. Returning mock data.");
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockData: Record<string, string> = {};
    framework.inputs.forEach(input => {
      mockData[input.id] = `[Magic] ข้อมูลสำหรับ "${input.label}" ที่เสกมาจากไอเดีย: "${idea}" (ตั้งค่า GEMINI_API_KEY เพื่อใช้ของจริง)`;
    });
    return mockData;
  }

  // Call Gemini API
  const systemInstruction = `คุณคือผู้เชี่ยวชาญด้าน Prompt Engineering หน้าที่ของคุณคือรับ "ไอเดียตั้งต้น" จากผู้ใช้ แล้วนำมาขยายความและกระจายข้อมูลลงในช่องต่างๆ ของ Prompt Framework ชื่อ "${framework.name}" ให้สมบูรณ์ที่สุด
ตอบกลับเป็น JSON object เท่านั้น โดยมี Key เป็น ID ของช่อง และ Value เป็นข้อความที่เติมแล้ว (ไม่ต้องมี Markdown block)

ช่องที่ต้องเติมข้อมูล:
${framework.inputs.map(input => `- ${input.id}: ${input.label} (${input.description})`).join('\n')}
`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ 
          parts: [{ text: `ไอเดียตั้งต้น: "${idea}"\n\nช่วยเติมข้อมูลลงใน JSON format ตามที่กำหนดไว้` }] 
        }],
        generationConfig: {
          responseMimeType: "application/json",
        },
        system_instruction: {
          parts: [{ text: systemInstruction }]
        }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
    }

    const rawData = await response.json();
    
    // Validate response structure
    const validatedData = GeminiResponseSchema.safeParse(rawData);
    if (!validatedData.success) {
      console.error("Invalid response structure from Gemini API:", validatedData.error);
      throw new Error("Failed to parse AI response");
    }

    const textResponse = validatedData.data.candidates[0]?.content?.parts[0]?.text;
    if (!textResponse) {
      throw new Error("Empty response from AI");
    }
    
    const parsedResult = JSON.parse(textResponse);
    
    // Ensure the result is a Record<string, string>
    const finalResult: AutofillResult = {};
    Object.entries(parsedResult).forEach(([key, value]) => {
      finalResult[key] = String(value);
    });

    return finalResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof z.ZodError) {
      throw new Error("AI output validation failed");
    }
    throw error instanceof Error ? error : new Error("Failed to generate autofill data");
  }
}
