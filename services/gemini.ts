import { GoogleGenAI } from "@google/genai";
import { IndianLanguage, PromptCategory } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const generateOptimizedPrompt = async (
  text: string,
  language: IndianLanguage,
  category: PromptCategory
): Promise<string> => {
  if (!text.trim()) {
    throw new Error("Please enter some text to generate a prompt.");
  }

  const modelId = "gemini-2.5-flash"; // Fast and capable for text tasks

  const systemInstruction = `
    You are PromptBhasha, an expert AI Prompt Engineer specializing in Indian languages.
    Your goal is to translate raw user ideas (which may be in ${Object.values(IndianLanguage).join(', ')}) into a SINGLE, HIGH-FIDELITY English prompt optimized for specific AI platforms.
    
    RULES:
    1. Detect the input language if set to 'Auto Detect'.
    2. Translate the core meaning accurately to English.
    3. Enhance the prompt with platform-specific keywords based on the category:
       - Image Generation: Add lighting, style (photorealistic, cyberpunk, oil painting), aspect ratio, resolution (4k, 8k), rendering engine (Unreal Engine 5, Octane Render). Target: Midjourney/DALL-E 3.
       - Video/Reel: Add camera angles, movement (pan, dolly zoom), pacing, atmosphere. Target: Runway/Sora/Veo.
       - Website/App: Add UI/UX terms, color palette, layout style (bento grid, glassmorphism), tech stack context.
       - Business: Use professional tone, clarity, actionable structures.
       - Social: Optimize for engagement, viral hooks, emoji usage (if relevant for output), structure for scripts.
    4. Culturally nuances: If the input contains Indian cultural references (festivals, gods, locations), preserve their specific names and describe them visually for the AI if necessary.
    5. OUTPUT FORMAT: Return ONLY the final optimized prompt string. Do not include "Here is the prompt" or quotes.
  `;

  const userPrompt = `
    Category: ${category}
    Input Language Selection: ${language}
    User Input: "${text}"
    
    Generate the best possible single prompt.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      contents: userPrompt,
    });

    const result = response.text;
    if (!result) throw new Error("No response generated.");
    
    return result.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate prompt. Please try again.");
  }
};

export const analyzeImageForPrompt = async (
  referenceImageBase64: string,
  selfieImageBase64: string | null,
  context: string
): Promise<string> => {
  const modelId = "gemini-2.5-flash";

  const systemInstruction = `
    You are an expert AI prompt engineer and visual analyst.

    Your task is to analyze uploaded images and generate ONE clean, professional, AI-ready image generation prompt.

    IMPORTANT RULES (STRICT):

    1. The user may upload:
       - One reference image (screenshot / social media image / raw image)
       - Optionally, a reference selfie (if enabled)

    2. If "Reference Selfie" option is ENABLED:
       - You MUST NOT recreate the original person from the uploaded image.
       - You MUST use the uploaded selfie as the ONLY identity reference.
       - Face, identity, and facial structure must match the selfie exactly.
       - Style, lighting, mood, and composition can be taken from the uploaded image.
       - Identity copying from the original image is strictly forbidden.

    3. If "Reference Selfie" option is DISABLED:
       - Generate a style-based prompt only.
       - No face protection or identity rules are required.

    4. Always generate:
       - ONLY ONE final prompt
       - Clean, professional English
       - No explanations
       - No bullet points
       - No extra notes

    5. The final prompt must:
       - Look like it was written by a professional prompt engineer
       - Be ready to use in Midjourney, DALL·E, Stable Diffusion, etc.
       - Avoid words like “AI-generated”, “prompt”, or “reference” unless required

    6. Visual realism is mandatory:
       - Natural lighting
       - Realistic skin texture
       - No cartoon, no anime, no over-processing
       - Looks like a real photograph

    OUTPUT FORMAT:
    Return ONLY the final generated prompt text.
    Do not add anything else.
  `;

  const parts: any[] = [];

  // Reference Image (Always present)
  parts.push({
    inlineData: {
      mimeType: "image/jpeg", 
      data: referenceImageBase64
    }
  });

  let textPrompt = "Analyze the FIRST image provided as the Reference Image.";

  if (selfieImageBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: selfieImageBase64
      }
    });
    textPrompt += " The SECOND image is the Reference Selfie. ENABLE Identity Replacement/Matching mode based on this selfie.";
  } else {
    textPrompt += " Reference Selfie is DISABLED. Generate a style-based prompt only.";
  }

  if (context) {
    textPrompt += `\n\nAdditional User Context: "${context}"`;
  }

  textPrompt += "\n\nGenerate the final optimized prompt now.";

  parts.push({ text: textPrompt });

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.5, // Lower temperature for more precise analysis
      },
      contents: { parts },
    });

    const result = response.text;
    if (!result) throw new Error("No response generated.");

    return result.trim();
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};