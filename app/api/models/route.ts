import { NextResponse } from "next/server"

export async function GET() {
  await new Promise((r) => setTimeout(r, 400))
  return NextResponse.json([
    { id: "gpt-3.5", label: "GPT-3.5", provider: "openai", contextWindow: 16_000 },
    { id: "gpt-4", label: "GPT-4", provider: "openai", contextWindow: 128_000 },
    { id: "claude-3-opus", label: "Claude 3 Opus", provider: "anthropic", contextWindow: 200_000 },
    { id: "llama-3-70b", label: "Llama 3 70B", provider: "groq", contextWindow: 8_192 },
    { id: "custom-sandbox", label: "Custom Sandbox", provider: "custom", contextWindow: 32_000 },
  ])
}
