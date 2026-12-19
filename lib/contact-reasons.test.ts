import assert from "node:assert/strict";
import test from "node:test";
import { contactHref, inquiryStarter, inquiryTypes, resolveContactReason, resolveInquiryType } from "./contact-reasons.ts";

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

test("incoming links select the matching inquiry choice, or none", () => {
  assert.equal(resolveInquiryType("role"), "role");
  assert.equal(resolveInquiryType("project"), "project");
  assert.equal(resolveInquiryType("walkthrough-scanning"), "project");
  assert.equal(resolveInquiryType("work-example"), "work-example");
  assert.equal(resolveInquiryType("connect"), "connect");
  assert.equal(resolveInquiryType("place"), undefined);
  assert.equal(resolveInquiryType("walkthrough-other"), undefined);
  assert.equal(resolveInquiryType("toString"), undefined);
  assert.equal(resolveInquiryType(["role"]), undefined);
});

test("each inquiry choice reuses its contact reason's starter text", () => {
  for (const { id } of inquiryTypes) assert.equal(inquiryStarter(id), resolveContactReason(id));
  assert.match(inquiryStarter("work-example"), /request a work example/);
});
