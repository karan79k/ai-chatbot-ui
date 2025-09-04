"use client"

import { useApp } from "@/context/app-context"
import { ChatBubble } from "./chat-bubble"

export function ChatWindow() {
  const { messages } = useApp()

  return (
    <main className="flex-1 overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-3xl flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground mt-16">
            Start by selecting a model and entering your prompt below.
          </div>
        ) : (
          messages.map((m) => <ChatBubble key={m.id} message={m} />)
        )}
      </div>
    </main>
  )
}
