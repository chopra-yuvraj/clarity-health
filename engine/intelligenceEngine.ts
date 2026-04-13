// ═══════════════════════════════════════════════════════
// clArIty — Intelligence Engine
// Gemini-powered diagnostic analysis & knowledge retrieval
// ═══════════════════════════════════════════════════════

import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosticReport, AttachedMedia, MedicalInsight } from '../core/definitions';
import { INTELLIGENCE_FALLBACK_MODELS, AI_PERSONA_PROMPT } from '../core/config';

// Lazy-initialized AI client — defers construction so the app renders
// even when no API key is configured yet
let _aiClient: GoogleGenAI | null = null;
const getAIClient = (): GoogleGenAI => {
  if (!_aiClient) {
    const apiKey = process.env.API_KEY || '';
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it to your .env file.");
    }
    _aiClient = new GoogleGenAI({ apiKey });
  }
  return _aiClient;
};

// Assembles multimodal content parts from heterogeneous user inputs
const assembleContentParts = (
  textInput: string,
  mediaFiles: AttachedMedia[],
  voiceData?: string
): any[] => {
  const parts: any[] = [];

  if (textInput) {
    parts.push({ text: textInput });
  }

  mediaFiles.forEach(media => {
    parts.push({
      inlineData: {
        mimeType: media.mimeType,
        data: media.data
      }
    });
  });

  if (voiceData) {
    parts.push({
      inlineData: {
        mimeType: 'audio/wav',
        data: voiceData
      }
    });
  }

  return parts;
};

// Primary diagnostic scan — processes symptoms, media, and voice into a structured report
export const runDiagnosticScan = async (
  textInput: string,
  mediaFiles: AttachedMedia[],
  voiceData?: string
): Promise<DiagnosticReport> => {
  const contentParts = assembleContentParts(textInput, mediaFiles, voiceData);

  if (contentParts.length === 0) {
    throw new Error("No input provided for analysis.");
  }

  let lastError: any = null;

  for (const modelName of INTELLIGENCE_FALLBACK_MODELS) {
    try {
      const response = await getAIClient().models.generateContent({
        model: modelName,
        contents: {
          role: 'user',
          parts: contentParts
        },
        config: {
          systemInstruction: AI_PERSONA_PROMPT,
          responseMimeType: "application/json",
          thinkingConfig: { thinkingBudget: 2048 },
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Critical"] },
              urgency: { type: Type.STRING, enum: ["Immediate", "Within 24 hours", "Routine"] },
              summary: { type: Type.STRING },
              labAnalysis: { type: Type.STRING },
              labPredictions: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestedFollowUpTests: { type: Type.ARRAY, items: { type: Type.STRING } },
              possibleConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
              doctorSummary: { type: Type.STRING },
              disclaimer: { type: Type.STRING },
              emergencyInstructions: { type: Type.ARRAY, items: { type: Type.STRING } },
              medications: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    purpose: { type: Type.STRING },
                    sideEffects: { type: Type.STRING },
                    warnings: { type: Type.STRING },
                    rationale: { type: Type.STRING },
                    alternatives: { type: Type.STRING }
                  }
                }
              },
              interactions: { type: Type.ARRAY, items: { type: Type.STRING } },
              riskScores: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    score: { type: Type.INTEGER },
                    status: { type: Type.STRING, enum: ["Normal", "Elevated", "High", "Critical"] }
                  }
                }
              },
              glossary: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING }
                  }
                }
              },
              followUpQuestions: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["riskLevel", "urgency", "summary", "possibleConditions", "recommendations", "doctorSummary", "disclaimer", "medications", "interactions", "riskScores", "glossary"]
          }
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error(`Empty response from model ${modelName}`);
      }

      return JSON.parse(resultText) as DiagnosticReport;

    } catch (error: any) {
      console.warn(`[Fallback Engine] Model ${modelName} failed:`, error.message);
      lastError = error;
      // Continue to next model on any failure (including quota exhaustion)
    }
  }

  console.error("Intelligence Engine — All fallback models failed. Last Error:", lastError);
  throw lastError;
};

// Knowledge retrieval — fetches comprehensive medical insight for a given condition
export const queryMedicalInsight = async (conditionName: string): Promise<MedicalInsight> => {
  let lastError: any = null;

  for (const modelName of INTELLIGENCE_FALLBACK_MODELS) {
    try {
      const response = await getAIClient().models.generateContent({
        model: modelName,
        contents: `Provide a comprehensive medical knowledge base article for the condition: "${conditionName}". 
        Ensure the language is accessible to a general audience but clinically accurate. 
        If the input is not a recognized medical condition, provide the closest match or a generic explanation of why it might not be found in the 'overview' and 'name' fields.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              overview: { type: Type.STRING },
              symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
              causes: { type: Type.ARRAY, items: { type: Type.STRING } },
              diagnosis: { type: Type.STRING },
              treatment: { type: Type.ARRAY, items: { type: Type.STRING } },
              prevention: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "overview", "symptoms", "causes", "diagnosis", "treatment", "prevention"]
          }
        }
      });

      const resultText = response.text;
      if (!resultText) throw new Error(`Empty response from model ${modelName}`);

      return JSON.parse(resultText) as MedicalInsight;

    } catch (error: any) {
      console.warn(`[Fallback Engine] Model ${modelName} failed on insight fetch:`, error.message);
      lastError = error;
    }
  }

  console.error("Intelligence Engine — All fallback models failed for medical insight. Last Error:", lastError);
  throw lastError;
};
