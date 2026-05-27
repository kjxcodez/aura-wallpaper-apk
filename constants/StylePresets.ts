export interface StylePreset {
  id: string;
  label: string;
  emoji: string;
  suffix: string;
  colors: [string, string];
  seed: number;
}

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: "cosmic",
    label: "Cosmic",
    emoji: "🌌",
    suffix: "deep space nebula galaxy stars cosmic 8k wallpaper",
    colors: ["#1A0533", "#9D6FE8"],
    seed: 256,
  },
  {
    id: "neon",
    label: "Neon",
    emoji: "⚡",
    suffix: "neon cyberpunk glowing lights dark background 4k wallpaper",
    colors: ["#FF006E", "#00F5FF"],
    seed: 137,
  },
  {
    id: "nature",
    label: "Nature",
    emoji: "🌿",
    suffix: "photorealistic nature landscape golden hour 8k wallpaper",
    colors: ["#1B4332", "#52B788"],
    seed: 512,
  },
  {
    id: "minimal",
    label: "Minimal",
    emoji: "◻",
    suffix: "minimalist clean abstract geometric shapes soft colors wallpaper",
    colors: ["#2D2D2D", "#888888"],
    seed: 999,
  },
  {
    id: "aurora",
    label: "Aurora",
    emoji: "🌈",
    suffix: "aurora borealis northern lights sky photography wallpaper",
    colors: ["#0077B6", "#00B4D8"],
    seed: 42,
  },
  {
    id: "lofi",
    label: "Lo-Fi",
    emoji: "🎵",
    suffix: "lofi aesthetic cozy room warm lights anime style wallpaper",
    colors: ["#4A1942", "#C77DFF"],
    seed: 777,
  },
  {
    id: "watercolor",
    label: "Watercolor",
    emoji: "🎨",
    suffix: "watercolor painting artistic soft brushstrokes pastel wallpaper",
    colors: ["#FF9A9E", "#FFECD2"],
    seed: 333,
  },
  {
    id: "dark",
    label: "Dark",
    emoji: "🖤",
    suffix: "dark moody dramatic cinematic black wallpaper high contrast",
    colors: ["#0A0A0A", "#2D2D2D"],
    seed: 666,
  },
];

export const STYLE_PRESETS_MAP: Record<string, StylePreset> = Object.fromEntries(
  STYLE_PRESETS.map((p) => [p.id, p])
);
