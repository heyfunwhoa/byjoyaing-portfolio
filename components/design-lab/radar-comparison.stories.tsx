import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RadarComparison } from "./radar-comparison";

const meta = {
  title: "Design Lab/Radar Comparison",
  component: RadarComparison,
  parameters: { layout: "padded" },
} satisfies Meta<typeof RadarComparison>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Comparison: Story = {};
