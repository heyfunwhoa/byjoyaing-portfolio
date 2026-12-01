import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TactileWorkbench } from "./tactile-workbench";

const meta = { title: "Design Lab/Tactile Workbench", component: TactileWorkbench, parameters: { layout: "padded" } } satisfies Meta<typeof TactileWorkbench>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactions: Story = {};
