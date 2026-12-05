import record from "../../content/workshop/automotive.json" with { type: "json" };
import { automotiveTopics } from "./topics.ts";

type Section = { id: string; label: string; paragraphs: string[] };

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function hasParagraphs(value: unknown): value is string[] {
  return Array.isArray(value) && value.length > 0 && value.every(isText);
}

export function readAutomotiveEditorial(input: typeof record) {
  if (!isText(input.description) || !hasParagraphs(input.origin)) {
    throw new Error(
      "The automotive landing page needs a description and introduction.",
    );
  }

  const sections = new Map<string, Section>();
  for (const entry of input.sections) {
    const topic = automotiveTopics.find(({ value }) => value === entry.topic);
    if (
      !topic ||
      sections.has(entry.topic) ||
      !hasParagraphs(entry.paragraphs)
    ) {
      throw new Error(
        "Automotive sections need a unique topic and at least one paragraph.",
      );
    }
    sections.set(topic.value, {
      id: topic.value,
      label: topic.label,
      paragraphs: entry.paragraphs,
    });
  }

  return {
    description: input.description,
    origin: input.origin,
    sections: [...sections.values()],
  };
}

export const automotivePage = readAutomotiveEditorial(record);
