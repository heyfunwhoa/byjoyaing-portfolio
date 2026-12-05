import { Blocks, Route, UsersRound } from "lucide-react";

export const editorialThemeIcons = { People: UsersRound, Strategy: Route, Systems: Blocks };
export type EditorialTheme = keyof typeof editorialThemeIcons;

export function EditorialThemeLabel({ theme }: { theme: EditorialTheme }) {
  const Icon = editorialThemeIcons[theme];
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon size={16} strokeWidth={1.8} aria-hidden="true" focusable="false" className="shrink-0" />
      {theme}
    </span>
  );
}
