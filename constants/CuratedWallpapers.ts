export interface DailyDrop {
  prompt: string;
  seed: number;
  title: string;
}

export interface TrendingItem {
  prompt: string;
  seed: number;
  label: string;
}

export const DAILY_DROPS: DailyDrop[] = [
  { prompt: "purple aurora borealis over snowy mountains misty", seed: 42, title: "Arctic Aurora" },
  { prompt: "neon tokyo street rain reflection cyberpunk night", seed: 137, title: "Tokyo Rain" },
  { prompt: "deep space nebula purple gold cosmic dust", seed: 256, title: "Nebula Drift" },
  { prompt: "underwater coral reef bioluminescent glow", seed: 888, title: "Deep Glow" },
  { prompt: "dark enchanted forest fireflies magical", seed: 1024, title: "Firefly Woods" },
  { prompt: "desert sand dunes sunset dramatic orange", seed: 999, title: "Dune Sunset" },
  { prompt: "cherry blossom sakura pink spring rain", seed: 111, title: "Sakura Mist" },
];

export const TRENDING: TrendingItem[] = [
  { prompt: "abstract fluid art purple teal gold swirl", seed: 2048, label: "Fluid Dream" },
  { prompt: "mountain lake reflection golden hour fog", seed: 333, label: "Mirror Lake" },
  { prompt: "thunderstorm lightning dramatic purple sky", seed: 666, label: "Storm Front" },
  { prompt: "minimal white geometric shapes shadow", seed: 9001, label: "White Space" },
];

export const CURATED_WALLPAPERS = [
  { id: "c1", prompt: "purple aurora borealis over snowy mountains", seed: 42 },
  { id: "c2", prompt: "neon tokyo street rain reflection cyberpunk", seed: 137 },
  { id: "c3", prompt: "deep space nebula purple gold cosmic", seed: 256 },
  { id: "c4", prompt: "minimal japanese zen garden sunset", seed: 512 },
  { id: "c5", prompt: "underwater coral reef bioluminescent", seed: 888 },
  { id: "c6", prompt: "dark forest fireflies magical night", seed: 1024 },
  { id: "c7", prompt: "abstract fluid art purple teal gold", seed: 2048 },
  { id: "c8", prompt: "mountain lake reflection golden hour", seed: 333 },
  { id: "c9", prompt: "city skyline night lights bokeh", seed: 777 },
  { id: "c10", prompt: "desert sand dunes sunset dramatic", seed: 999 },
  { id: "c11", prompt: "cherry blossom sakura pink spring", seed: 111 },
  { id: "c12", prompt: "thunderstorm lightning dramatic sky", seed: 666 },
];
