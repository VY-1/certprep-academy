import { c as createLucideIcon } from "./index-GkwhbHml.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function getDomainLabel(domain) {
  switch (domain.__kind__) {
    case "Medications":
      return "Medications";
    case "FederalRequirements":
      return "Federal Requirements";
    case "PatientSafety":
      return "Patient Safety & Quality Assurance";
    case "OrderEntry":
      return "Order Entry & Processing";
    case "Other":
      return domain.Other;
  }
}
function getDomainColor(domain) {
  switch (domain.__kind__) {
    case "Medications":
      return "text-primary border-primary/30 bg-primary/10";
    case "FederalRequirements":
      return "text-[oklch(0.75_0.15_280)] border-[oklch(0.75_0.15_280)]/30 bg-[oklch(0.75_0.15_280)]/10";
    case "PatientSafety":
      return "text-accent border-accent/30 bg-accent/10";
    case "OrderEntry":
      return "text-[oklch(0.75_0.18_55)] border-[oklch(0.75_0.18_55)]/30 bg-[oklch(0.75_0.18_55)]/10";
    case "Other":
      return "text-muted-foreground border-border bg-muted/30";
  }
}
export {
  CircleCheck as C,
  CircleX as a,
  getDomainColor as b,
  getDomainLabel as g
};
