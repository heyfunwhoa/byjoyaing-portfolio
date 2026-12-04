import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SchedulerComparison } from "./scheduler-comparison";
import { TreeViewComparison } from "./tree-view-comparison";

const meta = {
  title: "Design Lab/Tree and Scheduler",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;
export const TreeView: Story = { render: () => <TreeViewComparison /> };
export const Scheduler: Story = { render: () => <SchedulerComparison /> };
