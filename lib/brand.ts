// ================================
// File: lib/brand.ts  (no functional change, keep for central config)
// ================================
export const BRAND = {
  name: "Pilates Connect",
  meta: {
    title: "Pilates Connect — Pilates jobs, classes, and collaborations",
    description:
      "A professional marketplace where Pilates instructors and studios connect for classes, roles, and collaborations.",
  },
  assets: {
    icon: "/icon-pilates-connect.png",           // <-- PNG
    logo: "/Pilates%20Connect%20Logo.png",       // <-- your PNG with space, URL-encoded
  },
  colors: {
    cream: "#E9E6D9",
    blush: "#B89C8D",
    sage:  "#ADB4A6",
    moss:  "#919B8A",
    slate: "#545546",
  },
} as const