// Simulated "model" response based on params
import type { Parameters } from "./types"

export async function fakeGenerateResponse(prompt: string, params: Parameters, modelId: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 650))
  const variants = [
    "Here’s a concise take:",
    "Let’s explore that:",
    "Breaking it down:",
    "A thoughtful response:",
    "Good question! Consider this:",
  ]
  const idx = Math.min(
    variants.length - 1,
    Math.floor((params.temperature + Math.random()) * variants.length) % variants.length,
  )
  const clipped = prompt.trim().slice(0, Math.max(32, Math.min(prompt.length, 140)))
  return `${variants[idx]} [${modelId}] → ${clipped} ...\n\nThis is a simulated response using temperature=${params.temperature.toFixed(
    2,
  )} and maxTokens=${params.maxTokens}.`
}
