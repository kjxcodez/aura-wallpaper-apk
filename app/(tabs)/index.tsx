import { useRouter } from "expo-router";
import React from "react";
import { Platform, ScrollView, StatusBar, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { BottomCTA } from "@/components/home/BottomCTA";
import { DailyDropCard } from "@/components/home/DailyDropCard";
import { QuickGenerateBar } from "@/components/home/QuickGenerateBar";
import { StatsBar } from "@/components/home/StatsBar";
import { StylePresets } from "@/components/home/StylePresets";
import { TrendingGrid } from "@/components/home/TrendingGrid";
import { AuraHeader } from "@/components/shared/AuraHeader";
import { OrbBackground } from "@/components/shared/OrbBackground";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DAILY_DROPS } from "@/constants/CuratedWallpapers";
import type { StylePreset } from "@/constants/StylePresets";

export default function HomeScreen() {
  const router = useRouter();

  const todayIndex = new Date().getDate() % DAILY_DROPS.length;
  const dailyDrop = DAILY_DROPS[todayIndex];

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const handleGenerate = (prompt: string) => {
    router.push({ pathname: "/(tabs)/generate", params: { prompt } });
  };

  const handlePreset = (preset: StylePreset) => {
    router.push({
      pathname: "/(tabs)/generate",
      params: { preset: preset.id },
    });
  };

  const handleWallpaper = (item: { prompt: string; seed: number }) => {
    router.push({
      pathname: "/wallpaper/[id]",
      params: { id: item.seed.toString(), prompt: item.prompt },
    });
  };

  const handleDailyDrop = () => {
    router.push({
      pathname: "/wallpaper/[id]",
      params: { id: `daily-${todayIndex}`, prompt: dailyDrop.prompt },
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#080810" }}>
      <StatusBar barStyle="light-content" backgroundColor="#080810" />
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <OrbBackground />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          <AuraHeader />

          <Animated.View
            entering={FadeInDown.duration(500).delay(150)}
            style={{ paddingHorizontal: 24, marginBottom: 20 }}
          >
            <Text style={{ fontSize: 13, color: "#6B6B8A", marginBottom: 2 }}>
              {greeting}
            </Text>
            <Text
              style={{
                fontSize: 28,
                fontWeight: "800",
                color: "#F0EEF8",
                letterSpacing: -0.8,
                lineHeight: 34,
                fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
              }}
            >
              Your wall,{"\n"}your world.
            </Text>
          </Animated.View>

          <View style={{ marginBottom: 28 }}>
            <QuickGenerateBar onGenerate={handleGenerate} />
          </View>

          <View style={{ marginBottom: 32 }}>
            <StatsBar />
          </View>

          <View style={{ marginBottom: 32 }}>
            <SectionHeader
              title="Today's Drop"
              subtitle={new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
              actionLabel="View all →"
              onAction={() => router.push("/(tabs)/gallery")}
              delay={200}
            />
            <DailyDropCard
              title={dailyDrop.title}
              prompt={dailyDrop.prompt}
              seed={dailyDrop.seed}
              onPress={handleDailyDrop}
            />
          </View>

          <View style={{ marginBottom: 32 }}>
            <SectionHeader
              title="Browse by Style"
              subtitle="Tap to generate in this style"
              delay={350}
            />
            <StylePresets onPress={handlePreset} />
          </View>

          <View style={{ marginBottom: 24 }}>
            <SectionHeader
              title="Trending"
              subtitle="Popular wallpapers right now"
              actionLabel="Gallery →"
              onAction={() => router.push("/(tabs)/gallery")}
              delay={500}
            />
            <TrendingGrid onPress={handleWallpaper} />
          </View>

          <BottomCTA onPress={() => router.push("/(tabs)/generate")} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
