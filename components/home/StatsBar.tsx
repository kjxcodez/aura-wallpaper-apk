import React from "react";
import { Platform, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

const STATS = [
  { value: "∞", label: "Free Gens", color: "#9D6FE8" },
  { value: "100+", label: "Curated", color: "#2DD4BF" },
  { value: "8", label: "Styles", color: "#E879A0" },
];

export function StatsBar() {
  return (
    <Animated.View entering={FadeIn.duration(800).delay(900)}>
      <View
        style={{
          flexDirection: "row",
          marginHorizontal: 24,
          backgroundColor: "rgba(20,20,40,0.6)",
          borderRadius: 20,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.06)",
          padding: 16,
        }}
      >
        {STATS.map((stat, i) => (
          <React.Fragment key={stat.label}>
            <View style={{ flex: 1, alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 22,
                  fontWeight: "800",
                  color: stat.color,
                  fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
                }}
              >
                {stat.value}
              </Text>
              <Text style={{ fontSize: 11, color: "#6B6B8A", marginTop: 2 }}>
                {stat.label}
              </Text>
            </View>
            {i < 2 && (
              <View
                style={{
                  width: 1,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  marginVertical: 4,
                }}
              />
            )}
          </React.Fragment>
        ))}
      </View>
    </Animated.View>
  );
}
