import fetch from "node-fetch";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";

export const getGeminiReasoning = async (fund) => {
  try {
    const prompt = `
You are a SEBI-registered mutual fund advisor.

Give:
• Pros
• Cons
• Risk level
• Who should invest
• Ideal investment duration

Fund:
Name: ${fund.Funds}
Category: ${fund.Category}
1Y Return: ${fund["1 Yr Ret (%)"]}
3Y Return: ${fund["3 Yr Ret (%)"]}
5Y Return: ${fund["5 Yr Ret (%)"]}
Expense Ratio: ${fund["Expense Ratio (%)"]}
Sharpe Ratio: ${fund["Sharpe Ratio"]}
Volatility: ${fund["Standard Deviation"]}
AUM: ${fund["Net Assets (Cr)"]}
`;

    const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    console.log("GEMINI RAW RESPONSE:", JSON.stringify(data, null, 2));

    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Gemini did not return reasoning"
    );

  } catch (err) {
    console.error("Gemini Error:", err.message);
    return "Gemini analysis failed";
  }
};
