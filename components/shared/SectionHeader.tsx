import React from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  delay?: number;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  delay = 0,
}: SectionHeaderProps) {
  return (
    <Animated.View entering={FadeInDown.duration(500).delay(delay)}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginHorizontal: 24,
          marginBottom: 16,
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "800",
              color: "#F0EEF8",
              letterSpacing: -0.3,
              fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
            }}
          >
            {title}
          </Text>
          {subtitle && (
            <Text style={{ fontSize: 12, color: "#6B6B8A", marginTop: 2 }}>
              {subtitle}
            </Text>
          )}
        </View>
        {actionLabel && (
          <TouchableOpacity onPress={onAction}>
            <Text style={{ fontSize: 13, color: "#9D6FE8", fontWeight: "600" }}>
              {actionLabel}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
}
