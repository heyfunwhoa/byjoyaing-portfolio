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

test("every non-planned academy resource is listed under exactly one topic", async () => {
  const { academyResources } = await import("./lesson-guidance.ts");
  const listed = lessonTopics.flatMap((topic) => [...topic.labs]);
  assert.equal(
    new Set(listed).size,
    listed.length,
    "a lab is listed in two topics",
  );
  const ids = academyResources
    .filter((resource) => resource.availability !== "planned")
    .map((resource) => resource.id);
  assert.deepEqual([...listed].sort(), [...ids].sort());
});

test("featured paths exist and the recommended path is featured", async () => {
  const { featuredPathIds } = await import("./learning-paths.ts");
  const ids: string[] = learningPaths.map((path) => path.id);
  for (const id of featuredPathIds) assert.ok(ids.includes(id), id);
  assert.equal(featuredPathIds.length, 4);
  assert.ok(featuredPathIds.includes(learningPaths[0].id));
});

test("no lesson is listed before one of its prerequisites", async () => {
  const { getLessonGuidance } = await import("./lesson-guidance.ts");
  const position = new Map(topicOrder.map((slug, index) => [slug, index]));
  for (const slug of topicOrder) {
    for (const prerequisite of getLessonGuidance(slug)?.prerequisites ?? []) {
      assert.ok(
        position.get(prerequisite)! < position.get(slug)!,
        `${slug} is listed before its prerequisite ${prerequisite}`,
      );
    }
  }
});
