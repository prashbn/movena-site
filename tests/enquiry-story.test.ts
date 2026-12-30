import assert from "node:assert/strict";
import test from "node:test";
import { consultation, enquiries } from "../lib/enquiry-story.ts";

test("the demo starts with SMS and rotates through five distinct enquiries", () => {
  assert.deepEqual(enquiries.map(lead => lead.source), ["SMS", "WhatsApp", "Instagram", "Messenger", "Lead form"]);
  assert.equal(new Set(enquiries.map(lead => lead.question)).size, enquiries.length);
  assert.equal(new Set(enquiries.map(lead => lead.icon)).size, enquiries.length);
});

test("the examples distinguish coach review and automatic replies", () => {
  for (const lead of enquiries) {
    assert.ok(lead.answer.includes(lead.name));
    if (!("followUp" in lead)) {
      assert.deepEqual([lead.reply, lead.automatic, lead.offer], ["SMS", false, "SMS"]);
    }
  }
});

test("the offer and confirmation agree on the coach and time", () => {
  for (const lead of enquiries) {
    if ("followUp" in lead) continue;
    const { invitation, confirmation } = consultation(lead);
    const slot = "Coach Alex on Thu at 4:00 pm";
    assert.ok(invitation.includes(slot));
    assert.ok(confirmation.includes(slot));
    assert.match(invitation, /Reply YES/);
    assert.match(invitation, /30-minute consultation/);
    assert.match(confirmation, /30 min/);
  }
});

test("handovers go to the gym without an offer or appointment", () => {
  const handovers = enquiries.filter(lead => "followUp" in lead);
  assert.deepEqual(handovers.map(lead => [lead.source, lead.handover.reason]), [
    ["WhatsApp", "No approved answer"], ["Instagram", "Booking request"], ["Messenger", "Visit request"],
  ]);
  for (const lead of handovers) {
    assert.equal(lead.reply, lead.source);
    assert.equal("offer" in lead, false);
    assert.equal("time" in lead, false);
  }
});
