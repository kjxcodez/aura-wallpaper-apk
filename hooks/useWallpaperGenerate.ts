import { RESOLUTIONS } from "@/constants/Resolutions";
import { STYLE_PRESETS_MAP } from "@/constants/StylePresets";
import { generateWallpaperUrl, getThumbnailUrl } from "@/services/pollinations";
import { useAuraStore } from "@/store/useAuraStore";
import { useCallback, useState } from "react";
import { Image } from "react-native";

export function useWallpaperGenerate() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [currentSeed, setCurrentSeed] = useState<number | null>(null);
  const { setGenerating, addGenerated, activeResolution } = useAuraStore();

  const generate = useCallback(
    async (prompt: string, style?: string, seed?: number) => {
      setIsLoading(true);
      setGenerating(true);
      setError(null);

      const usedSeed = seed ?? Math.floor(Math.random() * 999999);
      const resolution = RESOLUTIONS.find((r) => r.id === activeResolution) ?? RESOLUTIONS[0];

      const preset = STYLE_PRESETS_MAP[style ?? ""];
      const fullPrompt = preset ? `${prompt}, ${preset.suffix}` : prompt;
      const url = generateWallpaperUrl(fullPrompt, resolution, usedSeed);

      try {
        await Image.prefetch(url);
        setCurrentUrl(url);
        setCurrentSeed(usedSeed);

        addGenerated({
          id: `gen-${usedSeed}-${Date.now()}`,
          prompt: fullPrompt,
          url,
          thumbnailUrl: getThumbnailUrl(fullPrompt, usedSeed),
          seed: usedSeed,
          style,
          createdAt: Date.now(),
        });

        return url;
      } catch {
        setError("Generation failed. Please try again.");
        return null;
      } finally {
        setIsLoading(false);
        setGenerating(false);
      }
    },
    [activeResolution]
  );

  return { generate, isLoading, error, currentUrl, currentSeed };
}
