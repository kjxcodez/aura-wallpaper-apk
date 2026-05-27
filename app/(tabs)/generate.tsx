import { SectionHeader } from "@/components/shared/SectionHeader";
import { GenerateButton } from "@/components/generate/GenerateButton";
import { GenerationPreview } from "@/components/generate/GenerationPreview";
import { PromptInput } from "@/components/generate/PromptInput";
import { ResolutionPicker } from "@/components/generate/ResolutionPicker";
import { StyleSelector } from "@/components/generate/StyleSelector";
import { useWallpaperGenerate } from "@/hooks/useWallpaperGenerate";
import { useAuraStore } from "@/store/useAuraStore";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GenerateScreen() {
  const [prompt, setPrompt] = useState("");
  const { activePreset } = useAuraStore();
  const { generate, isLoading, error, currentUrl, currentSeed } =
    useWallpaperGenerate();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    await generate(prompt.trim(), activePreset ?? undefined);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#080810" }}>
      <StatusBar barStyle="light-content" backgroundColor="#080810" />
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
          >
            <Animated.View
              entering={FadeInDown.duration(500)}
              style={{ paddingHorizontal: 24, paddingTop: 16, marginBottom: 24 }}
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
                Create
              </Text>
              <Text style={{ fontSize: 13, color: "#6B6B8A", marginTop: 4 }}>
                Describe any wallpaper and AI will bring it to life
              </Text>
            </Animated.View>

            <View style={{ marginBottom: 24 }}>
              <PromptInput value={prompt} onChangeText={setPrompt} />
            </View>

            <View style={{ marginBottom: 20 }}>
              <SectionHeader title="Style" subtitle="Optional style overlay" delay={200} />
              <StyleSelector />
            </View>

            <View style={{ marginBottom: 24 }}>
              <SectionHeader title="Resolution" delay={300} />
              <ResolutionPicker />
            </View>

            <View style={{ marginBottom: 28 }}>
              <GenerateButton
                onPress={handleGenerate}
                isLoading={isLoading}
                disabled={!prompt.trim()}
              />
            </View>

            {error && (
              <Text
                style={{
                  textAlign: "center",
                  color: "#E879A0",
                  fontSize: 13,
                  marginBottom: 16,
                }}
              >
                {error}
              </Text>
            )}

            {currentUrl && currentSeed && (
              <GenerationPreview
                url={currentUrl}
                seed={currentSeed}
                prompt={prompt}
              />
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
