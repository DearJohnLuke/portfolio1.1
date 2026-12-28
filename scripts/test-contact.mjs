// Run: node --no-warnings scripts/test-contact.mjs
import assert from "node:assert/strict";
import { validateContact, mailtoFallback } from "../lib/contact.js";

const ok = { firstname: "Ana", lastname: "Peeters", email: "ana@example.be", phone: "+32 470 12 34 56", service: "ai", message: "Hello, I need an AI agent." };
assert.deepEqual(validateContact(ok).errors, []);
assert.deepEqual(validateContact({ ...ok, firstname: "", lastname: " " }).errors, ["name"]);
assert.deepEqual(validateContact({ ...ok, lastname: "" }).errors, []); // one name is enough
assert.deepEqual(validateContact({ ...ok, email: "ana@" }).errors, ["email"]);
assert.deepEqual(validateContact({ ...ok, email: "a b@x.be" }).errors, ["email"]);
assert.deepEqual(validateContact({ ...ok, phone: "" }).errors, []); // phone optional
assert.deepEqual(validateContact({ ...ok, phone: "call me" }).errors, ["phone"]);
assert.deepEqual(validateContact({ ...ok, message: "short" }).errors, ["message"]);
assert.deepEqual(validateContact({ ...ok, message: "x".repeat(5001) }).errors, ["message"]);
assert.equal(validateContact({ ...ok, service: "hack" }).data.service, ""); // unknown service dropped
assert.equal(validateContact({ ...ok, firstname: "  Ana  " }).data.firstname, "Ana");
assert.deepEqual(validateContact({}).errors, ["name", "email", "message"]);
const link = mailtoFallback(ok, "AI agents", "Contact & more");
assert.ok(link.startsWith("mailto:jeanlucluzemba@robust-code.com?subject=Contact%20%26%20more&body="));
assert.ok(decodeURIComponent(link).includes("Hello, I need an AI agent.\n\n—\nAna Peeters\nana@example.be"));
console.log("contact tests OK (14 checks)");
