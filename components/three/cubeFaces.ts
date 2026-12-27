export interface CubeFaceMeta {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  ctaLabel: string;
  // Target cube rotation [rotX, rotY] bringing that face cleanly to the front (+Z)
  rotation: [number, number];
  accent: string;
}

export const CUBE_FACES: CubeFaceMeta[] = [
  {
    id: "docucheck",
    label: "DocuCheck",
    shortLabel: "DocuCheck",
    href: "#projects",
    ctaLabel: "Open project",
    rotation: [0, 0],
    accent: "#E8503A",
  },
  {
    id: "hirelens",
    label: "HireLens AI",
    shortLabel: "HireLens AI",
    href: "#projects",
    ctaLabel: "Open project",
    rotation: [0, -Math.PI / 2],
    accent: "#D9482F",
  },
  {
    id: "looplearn",
    label: "Loop Learn",
    shortLabel: "Loop Learn",
    href: "#projects",
    ctaLabel: "Open project",
    rotation: [0, Math.PI],
    accent: "#145A52",
  },
  {
    id: "stack",
    label: "Tech Stack",
    shortLabel: "Stack",
    href: "#skills",
    ctaLabel: "View skills",
    rotation: [0, Math.PI / 2],
    accent: "#B85D2B",
  },
  {
    id: "metrics",
    label: "Verified Stats",
    shortLabel: "Stats",
    href: "#achievements",
    ctaLabel: "View honors",
    rotation: [Math.PI / 2, 0],
    accent: "#E8503A",
  },
  {
    id: "contact",
    label: "Contact",
    shortLabel: "Contact",
    href: "#contact",
    ctaLabel: "Get in touch",
    rotation: [-Math.PI / 2, 0],
    accent: "#E8503A",
  },
];
