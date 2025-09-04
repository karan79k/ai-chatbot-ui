// Core types

export type Model = {
  id: string
  label: string
  provider: "openai" | "anthropic" | "groq" | "custom"
  contextWindow: number
}

export type Template = {
  id: string
  name: string
  content: string
}

export type Parameters = {
  temperature: number
  maxTokens: number
}

export type ChatMessage = {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  createdAt: number
}
