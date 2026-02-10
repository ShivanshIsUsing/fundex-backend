import axios from "axios";

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

export const analyzeFundWithGemini = async (fundData) => {
  try {
    const prompt = `
You are a mutual fund analyst AI.

Given this fund data, give:
1. Pros
2. Cons
3. Who should invest
4. Who should avoid
5. Risk level (Low / Medium / High)

Fund Data:
${JSON.stringify(fundData, null, 2)}
`;

    const response = await axios.post(
      `${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }
    );

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Gemini error:", error.response?.data || error.message);
    throw new Error("Gemini analysis failed");
  }
};
