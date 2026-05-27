import { ActionButton } from "@/components/shared/ActionButton";
import { useMediaSave } from "@/hooks/useMediaSave";
import { buildImageUrl } from "@/services/pollinations";
import { useAuraStore } from "@/store/useAuraStore";
import React, { useState } from "react";
import { Image, Text, View, useWindowDimensions } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface GenerationPreviewProps {
  url: string;
  seed: number;
  prompt: string;
}

export function GenerationPreview({
  url,
  seed,
  prompt,
}: GenerationPreviewProps) {
  const { width } = useWindowDimensions();
  const { toggleFavorite, isFavorite } = useAuraStore();
  const { saveWallpaper, saving } = useMediaSave();
  const [saved, setSaved] = useState(false);

  const imageWidth = width - 48;
  const imageHeight = imageWidth * 1.5;
  const itemId = `gen-${seed}`;
  const fav = isFavorite(itemId);

  const handleSave = async () => {
    const ok = await saveWallpaper(url);
    if (ok) setSaved(true);
  };

  const handleFavorite = () => {
    toggleFavorite({
      id: itemId,
      prompt,
      url,
      thumbnailUrl: buildImageUrl(prompt, 400, 600, seed),
      seed,
      createdAt: Date.now(),
    });
  };

  return (
    <Animated.View
      entering={FadeInUp.duration(600)}
      style={{ marginHorizontal: 24 }}
    >
      <View
        style={{
          borderRadius: 20,
          overflow: "hidden",
          backgroundColor: "#141428",
          marginBottom: 16,
        }}
      >
        <Image
          source={{ uri: url }}
          style={{ width: imageWidth, height: imageHeight }}
          resizeMode="cover"
        />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", gap: 28 }}>
        <ActionButton
          icon={saved ? "checkmark-circle" : "download"}
          label={saved ? "Saved" : saving ? "Saving..." : "Save"}
          onPress={handleSave}
          color="#2DD4BF"
          active={saved}
        />
        <ActionButton
          icon={fav ? "heart" : "heart-outline"}
          label="Favorite"
          onPress={handleFavorite}
          color="#E879A0"
          active={fav}
        />
      </View>

      <Text
        style={{
          fontSize: 12,
          color: "#6B6B8A",
          textAlign: "center",
          marginTop: 16,
        }}
      >
        Seed: {seed}
      </Text>
    </Animated.View>
  );
}
