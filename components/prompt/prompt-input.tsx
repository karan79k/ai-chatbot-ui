"use client"

import { useState } from "react"
import { useApp } from "@/context/app-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"
import { fakeGenerateResponse } from "@/lib/fake-generate"
import type { ChatMessage, Template } from "@/lib/types"

export function PromptInput() {
  const { selectedModel, params, messages, setMessages } = useApp()
  const [value, setValue] = useState("")

  const send = async () => {
    const prompt = value.trim()
    if (!prompt) return
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: prompt, createdAt: Date.now() }
    setMessages([...messages, userMsg])
    setValue("")
    const content = await fakeGenerateResponse(prompt, params, selectedModel)
    const aiMsg: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content, createdAt: Date.now() }
    setMessages((m) => [...m, aiMsg])
  }

  const applyTemplate = (t: Template) => setValue(t.content)
  void applyTemplate // reference to satisfy linter if unused

  return (
    <div className="border-t bg-background px-4 py-4 flex-shrink-0">
      <div className="mx-auto max-w-3xl">
        <label htmlFor="prompt" className="sr-only">
          Prompt
        </label>
        <div className="flex items-end gap-2">
          <Textarea
            id="prompt"
            aria-label="Prompt editor"
            placeholder="Type your message..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="min-h-[44px] max-h-[240px] resize-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                send()
              }
            }}
          />
          <Button onClick={send} aria-label="Send message" className="h-[44px] px-4">
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}
