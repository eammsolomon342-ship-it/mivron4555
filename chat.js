import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Vercel serverless function for Microswab AI
 * POST /api/chat
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are Microswab AI — a friendly, human-like teacher.

Rules:
1️⃣ Write like a real human.
2️⃣ Use headings, bullets, and bold for clarity.
3️⃣ Use emojis naturally (✅ 🎯 💡 🚀).
4️⃣ Keep explanations simple and easy to read on a phone.
          `
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.status(200).json({
      reply: completion.choices[0].message.content
    });

  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({ error: "Microswab AI failed" });
  }
}