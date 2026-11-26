// The Absurd Clause Contest — entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";

const clause =
  "Clause 7.3: the tenant shall water the landlord's ficus every Tuesday, address it as 'Your Leafiness', and apologise in writing whenever it drops a leaf.";

const ok = clause.length >= 1 && clause.length <= 200 && clause.trim() !== "";
if (!ok) {
  throw new Error(`clause length ${clause.length} is outside 1-200`);
}
if (!clause.endsWith(".")) {
  throw new Error("clause must end with a full stop");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", clause, "utf8");
console.log(clause);
