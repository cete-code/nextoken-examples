import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.NEXTOKEN_API_KEY,
  baseURL: "https://api.nextoken.biz/v1",
});

const response = await client.chat.completions.create({
  model: "nex-pro",
  messages: [{ role: "user", content: "Say hello in one sentence." }],
});

console.log(response.choices[0].message.content);
