import { NextResponse } from "next/server"

export async function GET() {
  await new Promise((r) => setTimeout(r, 300))
  return NextResponse.json([
    { id: "sum", name: "Summarize Text", content: "Summarize the following in 3 bullet points:\n\n{{text}}" },
    {
      id: "explain",
      name: "Explain Code",
      content: "Explain what the following code does in clear steps:\n\n```{{code}}```",
    },
    { id: "brainstorm", name: "Brainstorm Ideas", content: "Generate 10 creative ideas about: {{topic}}" },
  ])
}
