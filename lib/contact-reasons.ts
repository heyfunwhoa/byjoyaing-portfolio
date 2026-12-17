/**
 * Why a visitor opened the contact form, from the link they followed.
 * Only these keys are accepted; anything else leaves the message blank.
 * The starter text is editable and never sent unless the visitor submits it.
 */
const contactReasons = {
  role: "I'd like to talk about a role. ",
  project: "I have a question about one of your projects. ",
  connect: "Great to connect. ",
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

export function contactHref(reason: ContactReason) {
  return `/contact?reason=${reason}`;
}
