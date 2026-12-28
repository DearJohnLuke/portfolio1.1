// Contact form: rules shared by the browser (instant feedback) and the API (the real check).

export const CONTACT_TO = "jeanlucluzemba@robust-code.com";
export const services = ["ai", "web", "data", "it", "security"];

const LIMITS = { name: 100, email: 200, phone: 40, message: 5000 };
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const PHONE_RE = /^[+()\d\s.\-\/]{6,40}$/;

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Returns { data, errors }. errors = list of field names that are wrong.
export function validateContact(input = {}) {
  const data = {
    firstname: clean(input.firstname, LIMITS.name),
    lastname: clean(input.lastname, LIMITS.name),
    email: clean(input.email, LIMITS.email),
    phone: clean(input.phone, LIMITS.phone),
    service: services.includes(input.service) ? input.service : "",
    message: typeof input.message === "string" ? input.message.trim() : "",
  };
  const errors = [];
  if (!data.firstname && !data.lastname) errors.push("name");
  if (!EMAIL_RE.test(data.email)) errors.push("email");
  if (data.phone && !PHONE_RE.test(data.phone)) errors.push("phone");
  if (data.message.length < 10 || data.message.length > LIMITS.message) errors.push("message");
  return { data, errors };
}

// mailto: link with the visitor's message, used when the server cannot send it.
export function mailtoFallback({ firstname, lastname, email, phone, message }, serviceLabel, subject) {
  const signature = [`${firstname} ${lastname}`.trim(), email, phone, serviceLabel].filter(Boolean);
  const body = `${message}\n\n—\n${signature.join("\n")}`;
  return `mailto:${CONTACT_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
