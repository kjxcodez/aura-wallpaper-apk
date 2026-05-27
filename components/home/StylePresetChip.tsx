import type { StylePreset } from "@/constants/StylePresets";
import { buildImageUrl } from "@/services/pollinations";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  SlideInLeft,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

interface StylePresetChipProps {
  preset: StylePreset;
  onPress: (preset: StylePreset) => void;
  index: number;
}

export function StylePresetChip({
  preset,
  onPress,
  index,
}: StylePresetChipProps) {
  const scale = useSharedValue(1);
  const thumbUrl = buildImageUrl(preset.suffix, 200, 300, preset.seed);

  const handlePress = () => {
    Haptics.selectionAsync();
    scale.value = withSequence(withSpring(0.92), withSpring(1));
    onPress(preset);
  };

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      entering={SlideInLeft.duration(500).delay(index * 60)}
      style={animStyle}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.85}
        style={{ width: 90, marginLeft: index === 0 ? 24 : 0, marginRight: 12 }}
      >
        <View
          style={{
            width: 90,
            height: 130,
            borderRadius: 18,
            overflow: "hidden",
            backgroundColor: "#141428",
            marginBottom: 8,
          }}
        >
          <Image
            source={{ uri: thumbUrl }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
          <LinearGradient
            colors={[...preset.colors, "rgba(0,0,0,0.3)"] as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              opacity: 0.4,
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: 8,
              left: 8,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "rgba(0,0,0,0.4)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 14 }}>{preset.emoji}</Text>
          </View>
        </View>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "600",
            color: "#B8B6CC",
            textAlign: "center",
          }}
        >
          {preset.label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
