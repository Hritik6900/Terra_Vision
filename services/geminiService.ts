import { GoogleGenAI } from "@google/genai";

// Service to communicate with Gemini AI from the frontend.
// Note: API keys in frontend apps are suitable for demos/hackathons, but use a backend proxy in production.

export interface GenerateImageResponse {
  success: boolean;
  prompt: string;
  analysis: string;
  generated_image_url: string;
  original_image: string;
  error?: string;
}

export interface AnalyzeImageResponse {
  success: boolean;
  prompt: string;
  analysis: string;
  error?: string;
}

export interface GreenCorridorSuggestion {
  success: boolean;
  corridorPath: [number, number][];
  corridorType: string;
  reasoning: string;
  features: string[];
  error?: string;
}

const apiKey =
  import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

function ensureClient(): GoogleGenAI {
  if (!ai) {
    throw new Error(
      "Gemini API key missing. Set VITE_GEMINI_API_KEY (or GEMINI_API_KEY) in .env.local.",
    );
  }
  return ai;
}

async function fileToBase64(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }

  return btoa(binary);
}

function toDataUrl(mimeType: string, base64Data: string): string {
  return `data:${mimeType};base64,${base64Data}`;
}

const IMAGE_GENERATION_MODELS = [
  "gemini-2.5-flash-image",
  "gemini-3.1-flash-image-preview",
  "gemini-3-pro-image-preview",
];

function formatGeminiError(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);

  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("Quota exceeded")) {
    return "Image generation quota is exhausted or not enabled for this key. Enable Gemini paid billing/quota for image models in AI Studio and try again.";
  }

  if (raw.includes("NOT_FOUND") || raw.includes("not found for API version")) {
    return "The configured image model is not available for this API key/account.";
  }

  return raw;
}

/**
 * Analyze region and suggest optimal green corridor placement
 */
export async function analyzeRegionForGreenCorridor(
  centerLat: number,
  centerLng: number,
  activeLayers: string[],
  regionData: any
): Promise<GreenCorridorSuggestion> {
  try {
    const client = ensureClient();

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Given urban data, suggest a green corridor plan in strict JSON format.
Center: ${centerLat}, ${centerLng}
Active layers: ${JSON.stringify(activeLayers)}
Region data summary: ${JSON.stringify(regionData).slice(0, 5000)}

Return JSON with keys: corridorPath (array of [lat,lng], 4 points), corridorType (string), reasoning (string), features (string[] up to 5).`,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text?.trim();
    if (!text) throw new Error("Empty AI response for corridor analysis.");

    const parsed = JSON.parse(text) as {
      corridorPath?: [number, number][];
      corridorType?: string;
      reasoning?: string;
      features?: string[];
    };

    const fallbackPath: [number, number][] = [
      [centerLat + 0.003, centerLng - 0.003],
      [centerLat + 0.001, centerLng - 0.001],
      [centerLat, centerLng],
      [centerLat - 0.002, centerLng + 0.002],
    ];

    return {
      success: true,
      corridorPath:
        parsed.corridorPath && parsed.corridorPath.length >= 2
          ? parsed.corridorPath
          : fallbackPath,
      corridorType: parsed.corridorType || "adaptive green corridor",
      reasoning:
        parsed.reasoning ||
        "AI suggests this route to maximize shade connectivity and ecological continuity.",
      features:
        parsed.features && parsed.features.length > 0
          ? parsed.features
          : [
              "Shade trees",
              "Permeable pathways",
              "Native shrubs",
              "Bike lanes",
              "Solar lighting",
            ],
    };
  } catch (error) {
    return {
      success: false,
      corridorPath: [],
      corridorType: "",
      reasoning: "",
      features: [],
      error:
        error instanceof Error
          ? error.message
          : "Failed to analyze green corridor.",
    };
  }
}

/**
 * Generate image and get both the image and analysis text using Gemini
 */
export async function generateImageWithDetails(
  file: File,
  prompt: string
): Promise<GenerateImageResponse> {
  const originalImageUrl = URL.createObjectURL(file);

  try {
    const client = ensureClient();
    const fileBase64 = await fileToBase64(file);
    const mimeType = file.type || "image/jpeg";

    let generatedImagePart:
      | { inlineData?: { data?: string; mimeType?: string } }
      | undefined;
    let textParts: string[] = [];
    let lastError: unknown;

    for (const model of IMAGE_GENERATION_MODELS) {
      try {
        const response = await client.models.generateContent({
          model,
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Transform this uploaded urban street photo using the instructions below while preserving road perspective and major structures:\n${prompt}\n\nAlso include a concise analysis of key sustainability improvements.`,
                },
                {
                  inlineData: {
                    data: fileBase64,
                    mimeType,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ["TEXT", "IMAGE"],
          },
        });

        const parts = response.candidates?.[0]?.content?.parts || [];
        generatedImagePart = parts.find((part) => part.inlineData?.data) as
          | { inlineData?: { data?: string; mimeType?: string } }
          | undefined;
        textParts = parts
          .map((part) => part.text)
          .filter((t): t is string => Boolean(t));

        if (generatedImagePart?.inlineData?.data) {
          break;
        }
      } catch (error) {
        lastError = error;
      }
    }

    if (!generatedImagePart?.inlineData?.data) {
      throw new Error(
        lastError instanceof Error
          ? lastError.message
          : "Gemini did not return an image. Ensure your key has image-generation access.",
      );
    }

    const generatedMime = generatedImagePart.inlineData.mimeType || "image/png";
    const generatedImageUrl = toDataUrl(
      generatedMime,
      generatedImagePart.inlineData.data,
    );

    const analysis =
      textParts.join("\n").trim() ||
      "AI transformation completed successfully.";

    return {
      success: true,
      prompt,
      analysis,
      generated_image_url: generatedImageUrl,
      original_image: originalImageUrl,
    };
  } catch (error) {
    return {
      success: false,
      prompt,
      analysis: "",
      generated_image_url: originalImageUrl,
      original_image: originalImageUrl,
      error: formatGeminiError(error),
    };
  }
}

/**
 * Analyze an image using Gemini Vision
 */
export async function analyzeImage(
  file: File,
  prompt: string
): Promise<AnalyzeImageResponse> {
  try {
    const client = ensureClient();
    const fileBase64 = await fileToBase64(file);
    const mimeType = file.type || "image/jpeg";

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: fileBase64,
                mimeType,
              },
            },
          ],
        },
      ],
    });

    return {
      success: true,
      prompt,
      analysis:
        response.text?.trim() ||
        "Image analyzed, but no textual analysis was returned.",
    };
  } catch (error) {
    return {
      success: false,
      prompt,
      analysis: "",
      error:
        error instanceof Error ? error.message : "Failed to analyze image.",
    };
  }
}
