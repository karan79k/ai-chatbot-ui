import type { Meta, StoryObj } from "@storybook/react"
import { Modal } from "@/components/modal"
import { Button } from "@/components/ui/button"

const meta: Meta<typeof Modal> = { title: "Core/Modal", component: Modal }
export default meta
type Story = StoryObj<typeof Modal>

export const Example: Story = {
  render: () => (
    <Modal title="Hello Modal" trigger={<Button>Open</Button>}>
      <p className="text-sm">This is a modal using shadcn Dialog under the hood.</p>
    </Modal>
  ),
}
