// Checks that French and Dutch cover everything the English site shows.
// Run: node scripts/check-i18n.mjs   (exit code 1 on any gap)
import en from "../lib/i18n/messages/en.js";
import fr from "../lib/i18n/messages/fr.js";
import nl from "../lib/i18n/messages/nl.js";
import { projects, archive } from "../lib/projects.js";

const errors = [];

// Same keys, same array lengths, no empty strings (projects/archive checked below).
function compare(ref, other, path, lang) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(other) || other.length !== ref.length)
      return errors.push(`${lang}: ${path} should be a list of ${ref.length}`);
    return ref.forEach((v, i) => compare(v, other[i], `${path}[${i}]`, lang));
  }
  if (ref && typeof ref === "object") {
    if (!other || typeof other !== "object") return errors.push(`${lang}: ${path} missing`);
    for (const k of Object.keys(ref)) {
      if (path === "" && (k === "projects" || k === "archive")) continue;
      if (!(k in other)) errors.push(`${lang}: ${path}${path ? "." : ""}${k} missing`);
      else compare(ref[k], other[k], `${path}${path ? "." : ""}${k}`, lang);
    }
    for (const k of Object.keys(other))
      if (!(k in ref)) errors.push(`${lang}: ${path}${path ? "." : ""}${k} not in en.js`);
    return;
  }
  if (typeof ref !== typeof other) errors.push(`${lang}: ${path} has type ${typeof other}, expected ${typeof ref}`);
  else if (typeof other === "string" && !other.trim() && !path.endsWith("projectSuffix")) errors.push(`${lang}: ${path} is empty`);
}

for (const [lang, t] of [["fr", fr], ["nl", nl]]) {
  compare(en, t, "", lang);

  for (const p of projects) {
    const o = t.projects[p.num];
    if (!o) { errors.push(`${lang}: project ${p.num} (${p.short}) not translated`); continue; }
    for (const field of ["category", "description", "proof"])
      if (!o[field]) errors.push(`${lang}: project ${p.num} has no ${field}`);
    if (o.proof && o.proof.length !== p.proof.length)
      errors.push(`${lang}: project ${p.num} has ${o.proof.length} results, English has ${p.proof.length}`);
    if (o.stack && o.stack.length !== p.stack.length)
      errors.push(`${lang}: project ${p.num} stack has ${o.stack.length} items, English has ${p.stack.length}`);
  }
  for (const num of Object.keys(t.projects))
    if (!projects.some((p) => p.num === num)) errors.push(`${lang}: project ${num} does not exist`);

  for (const a of archive)
    if (!t.archive[a.name]?.note) errors.push(`${lang}: archive "${a.name}" not translated`);
  for (const name of Object.keys(t.archive))
    if (!archive.some((a) => a.name === name)) errors.push(`${lang}: archive "${name}" does not exist`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`i18n OK: en/fr/nl aligned, ${projects.length} projects and ${archive.length} archive items translated.`);
