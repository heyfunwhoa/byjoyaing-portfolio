import { permanentRedirect } from "next/navigation";

export default function LegacyGitPracticeRoute() {
  permanentRedirect("/builder-academy/version-control");
}
