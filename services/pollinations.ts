import { Resolution, RESOLUTIONS } from "@/constants/Resolutions";

const BASE_URL = "https://image.pollinations.ai/prompt";

export interface GenerateOptions {
  prompt: string;
  width?: number;
  height?: number;
  seed?: number;
  model?: "flux" | "turbo";
  enhance?: boolean;
  nologo?: boolean;
}

export function buildPollinationsUrl(options: GenerateOptions): string {
  const {
    prompt,
    width = 1080,
    height = 1920,
    seed,
    model = "flux",
    enhance = true,
    nologo = true,
  } = options;

  const encodedPrompt = encodeURIComponent(
    prompt + ", ultra detailed, 8k resolution, professional quality, wallpaper"
  );

  const params = new URLSearchParams({
    width: width.toString(),
    height: height.toString(),
    model,
    nologo: nologo.toString(),
    enhance: enhance.toString(),
    ...(seed !== undefined && { seed: seed.toString() }),
  });

  return `${BASE_URL}/${encodedPrompt}?${params.toString()}`;
}

export function generateWallpaperUrl(
  prompt: string,
  resolution: Resolution = RESOLUTIONS[0],
  seed?: number
): string {
  return buildPollinationsUrl({
    prompt,
    width: resolution.width,
    height: resolution.height,
    seed: seed ?? Math.floor(Math.random() * 999999),
    model: "flux",
  });
}

export function getThumbnailUrl(prompt: string, seed?: number): string {
  return buildPollinationsUrl({
    prompt,
    width: 400,
    height: 600,
    seed,
    model: "turbo",
  });
}

export function buildImageUrl(
  prompt: string,
  width = 1080,
  height = 1920,
  seed?: number
): string {
  return buildPollinationsUrl({ prompt, width, height, seed, model: "flux" });
}
