/**
 * The employer shown on the /connect/work card.
 *
 * Leave `currentEmployer` as null and the card stays blank: name, title, LinkedIn and
 * a QR code, with no company named. At a new job, fill it in with approved public
 * wording only. Do not add employer logos without the company's brand guidance.
 */
export type EmployerCard = {
  /** Company name, as the company writes it. */
  name: string;
  /** Your title at the company. */
  title: string;
  /** One short line about what the company helps with, from its public site. */
  pitch: string;
  /** The company's public website. */
  siteUrl: string;
  /** The company's official contact page, if you want visitors routed there. */
  contactUrl?: string;
};

export const currentEmployer: EmployerCard | null = null;

/** Shown when no employer is set. Matches the career record, without a company. */
export const blankWorkCard = {
  title: "Enterprise Cybersecurity Sales",
  message: "Great meeting you. Let’s keep the conversation going.",
} as const;
