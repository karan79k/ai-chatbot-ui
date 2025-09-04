// components/chat-bubble.tsx
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Clipboard, Download, Check } from "lucide-react"
import type { ChatMessage } from "@/lib/types"

export function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user"
  const [copied, setCopied] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const download = () => {
    const blob = new Blob([JSON.stringify(message, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "message.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`group w-fit max-w-[80%] md:max-w-xl p-3 rounded-2xl shadow-md transition-all ease-in-out duration-300 ${
        isUser
          ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white ml-auto"
          : "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100 mr-auto"
      }`}
      role="article"
      aria-label={`${isUser ? "User" : "Assistant"} message`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="whitespace-pre-wrap text-pretty text-sm leading-relaxed">
        {message.content}
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-2 flex gap-2 justify-end"
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label="Copy message"
              onClick={copy}
              className={`h-7 w-7 rounded-full transition-colors ${
                isUser ? "text-white/80 hover:bg-white/20" : "text-neutral-500 hover:bg-neutral-200 dark:text-neutral-400 dark:hover:bg-neutral-700"
              }`}
            >
              <motion.div
                key={copied ? "check" : "clipboard"}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? <Check className="h-4 w-4 text-green-300" /> : <Clipboard className="h-4 w-4" />}
              </motion.div>
            </Button>
            <motion.div whileTap={{ scale: 0.95 }} transition={{ duration: 0.1 }}>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Download message JSON"
                onClick={download}
                className={`h-7 w-7 rounded-full transition-colors ${
                  isUser ? "text-white/80 hover:bg-white/20" : "text-neutral-500 hover:bg-neutral-200 dark:text-neutral-400 dark:hover:bg-neutral-700"
                }`}
              >
                <Download className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}