import type { Meta, StoryObj } from "@storybook/react"
import { ChatBubble } from "@/components/chat/chat-bubble"

const meta: Meta<typeof ChatBubble> = { title: "Chat/ChatBubble", component: ChatBubble }
export default meta
type Story = StoryObj<typeof ChatBubble>

export const Assistant: Story = {
  args: {
    message: { id: "1", role: "assistant", content: "Hey there! How can I help you today?", createdAt: Date.now() },
  },
}

export const User: Story = {
  args: {
    message: { id: "2", role: "user", content: "Summarize this article.", createdAt: Date.now() },
  },
}
