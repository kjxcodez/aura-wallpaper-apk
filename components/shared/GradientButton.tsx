import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TouchableOpacity, ViewStyle } from "react-native";

interface GradientButtonProps {
  label: string;
  onPress: () => void;
  icon?: string;
  style?: ViewStyle;
}

export function GradientButton({
  label,
  onPress,
  icon,
  style,
}: GradientButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.88}
      style={[{ borderRadius: 22, overflow: "hidden" }, style]}
    >
      <LinearGradient
        colors={["#9D6FE8", "#E879A0"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          height: 44,
          borderRadius: 22,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 6,
          paddingHorizontal: 20,
        }}
      >
        <Text style={{ fontSize: 13, fontWeight: "700", color: "#fff" }}>
          {label}
        </Text>
        {icon && <Text style={{ fontSize: 14 }}>{icon}</Text>}
      </LinearGradient>
    </TouchableOpacity>
  );
}
