import { STYLE_PRESETS, StylePreset } from "@/constants/StylePresets";
import React from "react";
import { ScrollView } from "react-native";
import { StylePresetChip } from "./StylePresetChip";

interface StylePresetsProps {
  onPress: (preset: StylePreset) => void;
}

export function StylePresets({ onPress }: StylePresetsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingRight: 24 }}
    >
      {STYLE_PRESETS.map((preset, i) => (
        <StylePresetChip
          key={preset.id}
          preset={preset}
          onPress={onPress}
          index={i}
        />
      ))}
    </ScrollView>
  );
}
