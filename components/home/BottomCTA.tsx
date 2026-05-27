import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface BottomCTAProps {
  onPress: () => void;
}

export function BottomCTA({ onPress }: BottomCTAProps) {
  return (
    <Animated.View
      entering={FadeInUp.duration(600).delay(800)}
      style={{ marginHorizontal: 24, marginTop: 12 }}
    >
      <TouchableOpacity
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onPress();
        }}
        activeOpacity={0.88}
      >
        <LinearGradient
          colors={["rgba(157,111,232,0.15)", "rgba(232,121,160,0.15)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 22,
            borderWidth: 1,
            borderColor: "rgba(157,111,232,0.3)",
            padding: 20,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 17,
                fontWeight: "800",
                color: "#F0EEF8",
                letterSpacing: -0.3,
                fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
              }}
            >
              Create with AI
            </Text>
            <Text style={{ fontSize: 12, color: "#6B6B8A", marginTop: 3 }}>
              Free - Unlimited - Instant
            </Text>
          </View>
          <LinearGradient
            colors={["#9D6FE8", "#E879A0"]}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 20, color: "#fff" }}>✦</Text>
          </LinearGradient>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}
