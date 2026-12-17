import assert from "node:assert/strict";
import test from "node:test";
import { contactHref, resolveContactReason } from "./contact-reasons.ts";

test("known reasons start the message; unknown or repeated values leave it blank", () => {
  assert.match(resolveContactReason("role") ?? "", /role/);
  assert.match(resolveContactReason("project") ?? "", /project/);
  assert.match(resolveContactReason("connect") ?? "", /connect/);
  assert.match(resolveContactReason("place") ?? "", /^A place you should visit: \nWhat to do there: $/);
  assert.equal(resolveContactReason(undefined), undefined);
  assert.equal(resolveContactReason("toString"), undefined);
  assert.equal(resolveContactReason("<script>"), undefined);
  assert.equal(resolveContactReason(["role", "project"]), undefined);
});

test("contact links use the allowlisted reason", () => {
  assert.equal(contactHref("role"), "/contact?reason=role");
  assert.equal(contactHref("walkthrough-stack"), "/contact?reason=walkthrough-stack");
  assert.match(resolveContactReason("walkthrough-partner") ?? "", /walkthrough of partner atlas/);
});
