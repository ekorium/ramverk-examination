import OpenAI from "openai";

const BASE_URL = "https://api.groq.com/openai/v1";
const MODEL = "openai/gpt-oss-20b";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: BASE_URL,
});

export async function getAIResponse(prompt: string): Promise<string> {
  const response = await client.responses.create({
    model: MODEL,
    input: prompt,
  });

  return response.output_text;
}
