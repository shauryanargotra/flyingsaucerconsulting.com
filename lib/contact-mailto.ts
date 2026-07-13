export const CONTACT_SUBJECT = "New Flying Saucer Consulting inquiry";

export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  topic: 80,
  challenge: 1800,
} as const;

export type ContactMailtoValues = {
  name: string;
  email: string;
  company: string;
  topic: string;
  challenge: string;
};

function normalizeSingleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeMessage(value: string) {
  return value.replace(/\r\n?/g, "\n").trim();
}

function enforceLimit(label: string, value: string, limit: number) {
  if (value.length > limit) {
    throw new RangeError(`${label} is longer than ${limit} characters.`);
  }
}

export function buildContactMailto(
  recipient: string,
  values: ContactMailtoValues,
) {
  const destination = normalizeSingleLine(recipient);

  if (
    destination !== recipient.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(destination)
  ) {
    throw new Error("The contact email address is invalid.");
  }

  enforceLimit("Name", values.name, CONTACT_LIMITS.name);
  enforceLimit("Work email", values.email, CONTACT_LIMITS.email);
  enforceLimit("Company", values.company, CONTACT_LIMITS.company);
  enforceLimit("Primary area", values.topic, CONTACT_LIMITS.topic);
  enforceLimit("Challenge", values.challenge, CONTACT_LIMITS.challenge);

  const name = normalizeSingleLine(values.name);
  const email = normalizeSingleLine(values.email);
  const company = normalizeSingleLine(values.company);
  const topic = normalizeSingleLine(values.topic);
  const challenge = normalizeMessage(values.challenge);

  if (!name || !email || !challenge) {
    throw new Error("Name, work email, and challenge are required.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("The work email address is invalid.");
  }

  const body = [
    "Hello Flying Saucer Consulting,",
    "",
    "I would like to discuss the following constraint:",
    "",
    challenge,
    "",
    "Contact details",
    `Name: ${name}`,
    `Work email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Primary area: ${topic || "Not specified"}`,
    "",
    "Please reply to this email to arrange a confidential first conversation.",
  ].join("\n");

  return `mailto:${destination}?subject=${encodeURIComponent(CONTACT_SUBJECT)}&body=${encodeURIComponent(body)}`;
}
