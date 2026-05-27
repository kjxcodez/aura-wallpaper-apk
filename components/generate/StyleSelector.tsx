import { STYLE_PRESETS } from "@/constants/StylePresets";
import { useAuraStore } from "@/store/useAuraStore";
import * as Haptics from "expo-haptics";
import React from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export function StyleSelector() {
  const { activePreset, setActivePreset } = useAuraStore();

  return (
    <Animated.View entering={FadeInDown.duration(500).delay(200)}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 8 }}
      >
        {STYLE_PRESETS.map((preset) => {
          const isActive = activePreset === preset.id;
          return (
            <TouchableOpacity
              key={preset.id}
              onPress={() => {
                Haptics.selectionAsync();
                setActivePreset(isActive ? null : preset.id);
              }}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 20,
                backgroundColor: isActive
                  ? preset.colors[0] + "40"
                  : "rgba(20,20,40,0.6)",
                borderWidth: 1,
                borderColor: isActive
                  ? preset.colors[1]
                  : "rgba(255,255,255,0.08)",
              }}
            >
              <Text style={{ fontSize: 16 }}>{preset.emoji}</Text>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: isActive ? "700" : "500",
                  color: isActive ? preset.colors[1] : "#B8B6CC",
                }}
              >
                {preset.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}
