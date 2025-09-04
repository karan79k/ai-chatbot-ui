import type { Meta, StoryObj } from "@storybook/react"
import { Slider } from "@/components/ui/slider"

const meta: Meta<typeof Slider> = { title: "Core/Slider", component: Slider }
export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <Slider defaultValue={[0.5]} max={1} step={0.01} />
    </div>
  ),
}
