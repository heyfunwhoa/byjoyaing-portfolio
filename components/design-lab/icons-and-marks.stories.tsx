import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IconsAndMarks } from "./icons-and-marks";

const meta = {
  title: "Design Lab/Icons and Marks",
  component: IconsAndMarks,
  parameters: { layout: "padded" },
} satisfies Meta<typeof IconsAndMarks>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Library: Story = {};
