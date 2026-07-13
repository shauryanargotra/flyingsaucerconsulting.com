import assert from "node:assert/strict";
import test from "node:test";
import {
  buildContactMailto,
  CONTACT_LIMITS,
  CONTACT_SUBJECT,
} from "../lib/contact-mailto.ts";

test("builds a fixed-recipient email draft without adding form data to headers", () => {
  const result = buildContactMailto("info@fsconsulting.in", {
    name: "Alex Morgan",
    email: "alex@example.ca",
    company: "Northstar Operations",
    topic: "Project delivery",
    challenge: "Projects are finishing late despite additional capacity.",
  });

  const url = new URL(result);

  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "info@fsconsulting.in");
  assert.equal(url.searchParams.get("subject"), CONTACT_SUBJECT);
  assert.deepEqual([...url.searchParams.keys()].sort(), ["body", "subject"]);
  assert.match(url.searchParams.get("body"), /Name: Alex Morgan/);
  assert.match(url.searchParams.get("body"), /Primary area: Project delivery/);
});

test("keeps delimiter and newline input inside the encoded message body", () => {
  const result = buildContactMailto("info@fsconsulting.in", {
    name: "Alex\r\nBcc: attacker@example.com",
    email: "alex@example.ca",
    company: "North & South?subject=Changed",
    topic: "Other",
    challenge: "Line one\n&bcc=attacker@example.com\nLine three",
  });

  const url = new URL(result);

  assert.equal(url.pathname, "info@fsconsulting.in");
  assert.equal(url.searchParams.get("subject"), CONTACT_SUBJECT);
  assert.equal(url.searchParams.has("bcc"), false);
  assert.deepEqual([...url.searchParams.keys()].sort(), ["body", "subject"]);
  assert.match(url.searchParams.get("body"), /Bcc: attacker@example.com/);
  assert.match(url.searchParams.get("body"), /&bcc=attacker@example.com/);
});

test("rejects invalid destinations and oversized messages", () => {
  const validValues = {
    name: "Alex Morgan",
    email: "alex@example.ca",
    company: "",
    topic: "",
    challenge: "A valid challenge.",
  };

  assert.throws(
    () => buildContactMailto("info@fsconsulting.in\r\nBcc:test@example.com", validValues),
    /invalid/,
  );
  assert.throws(
    () =>
      buildContactMailto("info@fsconsulting.in", {
        ...validValues,
        challenge: "x".repeat(CONTACT_LIMITS.challenge + 1),
      }),
    /longer/,
  );
});
