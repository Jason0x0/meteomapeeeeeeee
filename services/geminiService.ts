import { GoogleGenAI, Type } from "@google/genai";
import { MoodData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        locationName: { type: Type.STRING, description: "The name of the location provided." },
        weather: { type: Type.STRING, description: "A creative, evocative description of the current weather (e.g., 'A gentle, persistent drizzle kisses the cobblestones')." },
        title: { type: Type.STRING, description: "A poetic and evocative title for the mood (e.g., 'Parisian Melancholy')." },
        description: { type: Type.STRING, description: "A one-paragraph, immersive description of the generated atmosphere and feeling." },
        poem: { type: Type.STRING, description: "A short, 4-line poem that captures the essence of the mood. Newlines must be escaped as \\n." },
        theme: {
            type: Type.OBJECT,
            properties: {
                backgroundColor: { type: Type.STRING, description: "A CSS-compatible background, preferably a subtle linear-gradient (e.g., 'linear-gradient(to top, #2c3e50, #4ca1af)')." },
                textColor: { type: Type.STRING, description: "A hex color code for the text that ensures good contrast with the background (e.g., '#FFFFFF')." },
                fontStyle: { type: Type.STRING, description: "The font style, either 'normal' or 'italic'." },
            },
            required: ['backgroundColor', 'textColor', 'fontStyle']
        },
        weatherEffect: { type: Type.STRING, description: "The most fitting visual effect. Options: 'rain', 'snow', 'sun_rays', 'clouds', 'stars', 'none'." },
        silhouettes: {
            type: Type.ARRAY,
            description: "An array of 3-4 varied, animated silhouettes to inhabit the scene. Include a mix of human figures and elemental (weather, nature) or iconic (landmarks, animals) representations.",
            items: {
                type: Type.OBJECT,
                properties: {
                    svg: { type: Type.STRING, description: "The raw, single-line, URL-encoded SVG code for a black silhouette. All quotes inside must be escaped." },
                    position: {
                        type: Type.OBJECT,
                        properties: {
                            bottom: { type: Type.STRING, description: "CSS `bottom` property (e.g., '10%')." },
                            left: { type: Type.STRING, description: "Optional CSS `left` property (e.g., '5%')." },
                            right: { type: Type.STRING, description: "Optional CSS `right` property (e.g., '5%')." },
                            transform: { type: Type.STRING, description: "CSS `transform` property (e.g., 'scale(0.8)')." },
                            width: { type: Type.STRING, description: "CSS `width` property (e.g., '150px')." },
                        },
                        required: ['bottom', 'transform', 'width']
                    },
                    animation: { type: Type.STRING, description: "CSS `animation` property that creates a smooth, continuous loop (e.g., 'sway 8s ease-in-out infinite')." },
                    keyframes: { type: Type.STRING, description: "The full CSS `@keyframes` rule for the animation. Ensure it loops seamlessly and is a valid JSON string." },
                    fact: { type: Type.STRING, description: "A short (10-15 word) interesting cultural fact or poetic description related to the silhouette. All quotes must be escaped." },
                    type: { type: Type.STRING, description: "The type of silhouette. Options: 'human', 'elemental', 'landmark', 'fauna'."}
                },
                required: ['svg', 'position', 'animation', 'keyframes', 'fact']
            }
        }
    },
    required: ['locationName', 'weather', 'title', 'description', 'poem', 'theme', 'weatherEffect']
};


export const generateMoodForLocation = async (locationName: string): Promise<MoodData> => {
    try {
        const prompt = `You are MeteoMood, an AI that creates immersive atmospheric experiences based on a location. You combine real-world cultural knowledge with simulated weather to generate a unique mood.
        
For the location "${locationName}", generate a complete JSON object that strictly follows the provided schema.

**CRITICAL INSTRUCTION**: The output MUST be a single, valid JSON object. All string values within the JSON must be properly escaped. Specifically:
- Double quotes (") inside a string must be escaped as \\".
- Newlines inside a string must be escaped as \\n.
- Backslashes (\\) inside a string must be escaped as \\\\.
Failure to produce perfectly valid JSON will break the application.

Be creative, poetic, and ensure the theme colors are harmonious.

For the silhouettes:
1.  **Variety is key**: Generate a mix of 3-4 types: 'human' (culturally appropriate), 'elemental' (wind, sunbeam), 'fauna' (local animal), or 'landmark'.
2.  **Activities**: Actions must match the mood (e.g., walking with an umbrella in rainy London).
3.  **Animation**: Provide the full '@keyframes' rule as a single, valid JSON string.
4.  **Cultural Fact**: Provide a short, engaging fact (10-15 words). This is mandatory.
5.  **SVG Format**: SVGs must be raw, URL-encoded, single-line strings.
6.  **Poem Formatting**: The 'poem' field must be a single string with newlines escaped as \\n.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        const data: MoodData = JSON.parse(jsonText);
        return data;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate mood from Gemini API.");
    }
};