"use client"

import { AppProvider } from "@/context/app-context"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar/sidebar"
import { ChatWindow } from "@/components/chat/chat-window"
import { PromptInput } from "@/components/prompt/prompt-input"
import type { Template } from "@/lib/types"
import Image from "next/image"
import { useApp } from "@/context/app-context"

function PlaygroundContent() {
  const { isSidebarOpen } = useApp()

  const handleLoadTemplate = (t: Template) => {
    const textarea = document.getElementById("prompt") as HTMLTextAreaElement | null
    if (textarea) {
      textarea.focus()
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set
      setter?.call(textarea, t.content)
      textarea.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }

  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {isSidebarOpen && <Sidebar onLoadTemplate={handleLoadTemplate} />}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ChatWindow />
          <PromptInput />
        </div>
      </div>

      {/* Hidden design references for parity */}
      <div className="sr-only">
        <Image src="/images/ai-playground-compact.png" alt="Compact design reference" width={860} height={452} />
        <Image src="/images/ai-playground-wide.png" alt="Wide design reference" width={1338} height={693} />
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <AppProvider>
      <PlaygroundContent />
    </AppProvider>
  )
}
