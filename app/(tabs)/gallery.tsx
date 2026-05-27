import { CURATED_WALLPAPERS } from "@/constants/CuratedWallpapers";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WallpaperGrid } from "@/components/shared/WallpaperGrid";
import { buildImageUrl } from "@/services/pollinations";
import { useAuraStore } from "@/store/useAuraStore";
import React, { useMemo } from "react";
import { Platform, StatusBar, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GalleryScreen() {
  const { generated } = useAuraStore();

  const allWallpapers = useMemo(() => {
    const curated = CURATED_WALLPAPERS.map((w) => ({
      id: w.id,
      prompt: w.prompt,
      seed: w.seed,
      thumbnailUrl: buildImageUrl(w.prompt, 400, 600, w.seed),
    }));
    const gen = generated.map((w) => ({
      id: w.id,
      prompt: w.prompt,
      seed: w.seed,
      url: w.url,
      thumbnailUrl: w.thumbnailUrl,
    }));
    return [...gen, ...curated];
  }, [generated]);

  const header = (
    <View>
      <Animated.View
        entering={FadeInDown.duration(500)}
        style={{ paddingHorizontal: 24, paddingTop: 16, marginBottom: 8 }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "800",
            color: "#F0EEF8",
            letterSpacing: -0.8,
            fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
          }}
        >
          Gallery
        </Text>
        <Text style={{ fontSize: 13, color: "#6B6B8A", marginTop: 4 }}>
          {allWallpapers.length} wallpapers
        </Text>
      </Animated.View>

      {generated.length > 0 && (
        <SectionHeader
          title="Your Creations"
          subtitle={`${generated.length} generated`}
          delay={100}
        />
      )}

      {generated.length === 0 && (
        <SectionHeader
          title="Curated Collection"
          subtitle="Ready-to-use AI wallpapers"
          delay={100}
        />
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#080810" }}>
      <StatusBar barStyle="light-content" backgroundColor="#080810" />
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <WallpaperGrid items={allWallpapers} ListHeaderComponent={header} />
      </SafeAreaView>
    </View>
  );
}
