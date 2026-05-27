import { EmptyFavorites } from "@/components/favorites/EmptyFavorites";
import { WallpaperGrid } from "@/components/shared/WallpaperGrid";
import { useAuraStore } from "@/store/useAuraStore";
import React from "react";
import { Platform, StatusBar, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FavoritesScreen() {
  const { favorites } = useAuraStore();

  const items = favorites.map((w) => ({
    id: w.id,
    prompt: w.prompt,
    seed: w.seed,
    url: w.url,
    thumbnailUrl: w.thumbnailUrl,
  }));

  const header = (
    <Animated.View
      entering={FadeInDown.duration(500)}
      style={{ paddingHorizontal: 24, paddingTop: 16, marginBottom: 16 }}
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
        Saved
      </Text>
      <Text style={{ fontSize: 13, color: "#6B6B8A", marginTop: 4 }}>
        {favorites.length} favorite{favorites.length !== 1 ? "s" : ""}
      </Text>
    </Animated.View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#080810" }}>
      <StatusBar barStyle="light-content" backgroundColor="#080810" />
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <WallpaperGrid
          items={items}
          ListHeaderComponent={header}
          ListEmptyComponent={<EmptyFavorites />}
        />
      </SafeAreaView>
    </View>
  );
}
