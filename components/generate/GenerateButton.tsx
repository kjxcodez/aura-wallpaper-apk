import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface GenerateButtonProps {
  onPress: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function GenerateButton({
  onPress,
  isLoading,
  disabled,
}: GenerateButtonProps) {
  const handlePress = () => {
    if (isLoading || disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onPress();
  };

  return (
    <Animated.View entering={FadeInDown.duration(500).delay(400)}>
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.88}
        disabled={isLoading || disabled}
        style={{
          marginHorizontal: 24,
          borderRadius: 24,
          overflow: "hidden",
          opacity: disabled ? 0.5 : 1,
        }}
      >
        <LinearGradient
          colors={["#9D6FE8", "#E879A0"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height: 56,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            gap: 8,
          }}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Text style={{ fontSize: 16, fontWeight: "800", color: "#fff" }}>
                Generate Wallpaper
              </Text>
              <Text style={{ fontSize: 16, color: "#fff" }}>✦</Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}
