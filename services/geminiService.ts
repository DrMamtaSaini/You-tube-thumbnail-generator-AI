import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateThumbnail = async (title: string, headshotBase64: string, mimeType: string): Promise<string | null> => {
  try {
    const model = 'gemini-2.5-flash-image-preview';

    const prompt = `
      You are an expert graphic designer AI specializing in creating viral YouTube thumbnails. Your primary goal is to generate a thumbnail that strictly adheres to the technical specifications required by YouTube.

      **Video Title:** "${title}"

      ---
      **CRITICAL OUTPUT REQUIREMENTS (NON-NEGOTIABLE):**
      - **Dimensions:** The final image MUST be exactly 1280x720 pixels.
      - **Aspect Ratio:** This results in a perfect 16:9 aspect ratio. Do NOT deviate.
      - **File Size:** The generated image should be optimized to be well under 2 MB.
      ---

      **Design Instructions:**
      1.  **Analyze Title:** Understand the theme and energy of the video title: "${title}".
      2.  **Isolate Headshot:** Take the provided headshot, expertly cut out the person, and discard the original background.
      3.  **Create New Background:** Design a completely new, vibrant, and relevant background that complements the video title. Make it visually stimulating and professional.
      4.  **Composite Image:** Place the cutout of the person onto the new background. Ensure the composition is dynamic and draws the viewer's eye.
      5.  **Add Legible Text:** Overlay the video title, "${title}", onto the thumbnail. The text must be LARGE, BOLD, and have high contrast against the background. Use techniques like outlines, drop shadows, or background shapes to ensure maximum readability on all screen sizes.
      6.  **Final Polish:** The final image should be a single, cohesive, and professional thumbnail ready for upload. Do not include any watermarks, logos, or extra text not specified.

      **Final Check:** Before outputting, confirm the image is precisely 1280x720 pixels (16:9). This is the most important instruction.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: headshotBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    return null;
  } catch (error) {
    console.error("Error generating thumbnail with Gemini API:", error);
    throw new Error("Failed to generate thumbnail. The AI model may be overloaded or the input was rejected. Please try again later.");
  }
};
