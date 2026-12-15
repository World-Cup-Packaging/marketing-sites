// The CSI site's main menu (top of every page; the top row also shows in the footer).
// Follows Carrie's "Landing Pages" list (Master spreadsheet, Dec 2026).
// The site falls back to this when the editor isn't set up; "Load starting content" copies it in.
import type { NavItem } from "@sites/ui";

export const menu: NavItem[] = [
  { label: "New machines", href: "/machines", children: [
    { label: "Winders", href: "/machines/winders", children: [
      { label: "Dual turret winders", href: "/machines/dual-turret-winders" },
      { label: "Single turret winders", href: "/machines/single-turret-winders" },
      { label: "Cantilevered torque winders", href: "/machines/cantilevered-torque-winders" },
      { label: "Coreless winders", href: "/machines/coreless-winder-825" },
      { label: "Budget winders", href: "/machines/budget-winders" },
      { label: "Unwinders", href: "/machines/unwinders" },
  ] },
    { label: "Bag machines", href: "/machines/bag-machines" },
    { label: "Separators", href: "/machines/bag-separator" },
  ] },
  { label: "Rebuilds", href: "/rebuilds", children: [
    { label: "Winders", href: "/rebuilds/winders" },
    { label: "Bag machines", href: "/rebuilds/bag-machines" },
    { label: "Separators", href: "/rebuilds/separators" },
    { label: "Controls only", href: "/rebuilds/controls" },
    { label: "Loaner Program", href: "/rebuilds/loaner-program" },
  ] },
  { label: "Add-ons", href: "/add-ons", children: [
    { label: "Safety upgrades", href: "/add-ons/safety-upgrades" },
    { label: "Edge trimmers", href: "/add-ons/edge-trimmers" },
    { label: "Slit sealers", href: "/add-ons/slit-sealers" },
  ] },
  { label: "Service", href: "/service", children: [
    { label: "Start-ups", href: "/service/start-ups" },
    { label: "Post-sales support", href: "/service/post-sales-support" },
  ] },
  { label: "CSI-Parts", href: "/parts" },
  { label: "Case studies", href: "/case-studies", children: [
    { label: "Cantilevered Torque Winder", href: "/case-studies/cantilevered-torque-winder" },
    { label: "Safety upgrades", href: "/case-studies/safety-upgrades" },
  ] },
  { label: "Industries", href: "/industries", children: [
    { label: "Blown film", href: "/industries/blown-film" },
    { label: "Paper", href: "/industries/paper" },
    { label: "Non-woven", href: "/industries/non-woven" },
  ] },
  { label: "About", href: "/about" },
];
