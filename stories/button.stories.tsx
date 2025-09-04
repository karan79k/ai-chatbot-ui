import type { Meta, StoryObj } from "@storybook/react"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof Button> = { title: "Core/Button", component: Button }
export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = { args: { children: "Click me" } }
export const Ghost: Story = { args: { children: "Ghost", variant: "ghost" } }
