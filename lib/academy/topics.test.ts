import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../ai-academy.ts";
import { learningPaths } from "./learning-paths.ts";
import { getLessonTopic, lessonTopics, topicOrder } from "./topics.ts";

test("every lesson belongs to exactly one topic", () => {
  const slugs = new Set(lessons.map((lesson) => lesson.slug));
  assert.equal(
    new Set(topicOrder).size,
    topicOrder.length,
    "a lesson is listed in two topics",
  );
  assert.deepEqual([...topicOrder].sort(), [...slugs].sort());
  for (const lesson of lessons)
    assert.ok(getLessonTopic(lesson.slug), lesson.slug);
});

test("topics have unique ids and are not empty", () => {
  assert.equal(
    new Set(lessonTopics.map((topic) => topic.id)).size,
    lessonTopics.length,
  );
  for (const topic of lessonTopics) assert.ok(topic.slugs.length > 0, topic.id);
});

test("the catalog follows topic order and starts with the lifecycle lesson", () => {
  assert.deepEqual(
    lessons.map((lesson) => lesson.slug),
    [...topicOrder],
  );
  assert.equal(lessons[0].slug, "idea-to-verified-release");
});

test("learning paths keep their own sequences", () => {
  const delivery = learningPaths.find((path) => path.id === "delivery");
  assert.equal(delivery?.slugs[1], "privacy");
});
