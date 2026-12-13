import assert from "node:assert/strict";
import test from "node:test";
import { enquiries } from "../lib/enquiry-story.ts";

test("each enquiry has a different source and first reply channel", () => {
  assert.deepEqual(enquiries.map(({source, reply}) => [source, reply]), [
    ["Meta", "SMS"], ["Google", "WhatsApp"],
  ]);
});

test("each consultation uses a supported channel and the time offered", () => {
  for (const lead of enquiries) {
    assert.ok(["SMS", "Email"].includes(lead.offer));
    assert.ok(lead.invitation.includes(lead.time));
    assert.match(lead.invitation, /Reply YES/);
    assert.match(lead.invitation, /30-minute consultation/);
  }
});

test("the two examples show distinct coaches and membership choices", () => {
  assert.deepEqual(enquiries.map(({name, coach, joined}) => [name, coach, joined]), [
    ["Sam", "Coach Alex", "Unlimited membership"],
    ["Priya", "Coach Jordan", "10-class pack"],
  ]);
});
