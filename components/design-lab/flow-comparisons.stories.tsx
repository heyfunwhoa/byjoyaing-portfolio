import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FunnelComparison } from "./funnel-comparison";
import { SankeyComparison } from "./sankey-comparison";

const meta = {
  title: "Design Lab/Flow Comparisons",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;
export const Funnel: Story = { render: () => <FunnelComparison /> };
export const Sankey: Story = { render: () => <SankeyComparison /> };
