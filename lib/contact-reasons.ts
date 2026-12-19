/**
 * Why a visitor opened the contact form, from the link they followed.
 * Only these keys are accepted; anything else leaves the message blank.
 * The starter text is editable and never sent unless the visitor submits it.
 */
const contactReasons = {
  role: "I'd like to talk about a role. ",
  project: "I have a question about one of your projects. ",
  connect: "Great to connect. ",
  "work-example": "I'd like to request a work example. ",
  place: "A place you should visit: \nWhat to do there: ",
  "walkthrough-stack": "I'd like a walkthrough of stack atlas. ",
  "walkthrough-scanning": "I'd like a walkthrough of secret scanning atlas. ",
  "walkthrough-partner": "I'd like a walkthrough of partner atlas. ",
} as const;

export type ContactReason = keyof typeof contactReasons;

export function resolveContactReason(value: string | string[] | undefined) {
  return typeof value === "string" && Object.hasOwn(contactReasons, value)
    ? contactReasons[value as ContactReason]
    : undefined;
}

/**
 * The optional "What brings you here?" choices on the contact form. The choice only adds
 * starter text: it is not sent on its own, and it never grants access to private work.
 */
export const inquiryTypes = [
  { id: "role", label: "Career opportunities" },
  { id: "project", label: "Projects & walkthroughs" },
  { id: "work-example", label: "Work examples" },
  { id: "connect", label: "Let's connect" },
] as const satisfies readonly { id: ContactReason; label: string }[];

export type InquiryType = (typeof inquiryTypes)[number]["id"];

export function inquiryStarter(type: InquiryType) {
  return contactReasons[type];
}

/** The choice to show as selected for an incoming link. Reasons with no matching choice select nothing. */
export function resolveInquiryType(value: string | string[] | undefined): InquiryType | undefined {
  if (typeof value !== "string" || !Object.hasOwn(contactReasons, value)) return undefined;
  if (value.startsWith("walkthrough-")) return "project";
  return inquiryTypes.find((type) => type.id === value)?.id;
}

export function contactHref(reason: ContactReason) {
  return `/contact?reason=${reason}`;
}
