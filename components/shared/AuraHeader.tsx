import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

export function AuraHeader() {
  const pulseAnim = useSharedValue(1);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 1800 }),
        withTiming(1, { duration: 1800 }),
      ),
      -1,
      false,
    );
  }, []);

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnim.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.duration(600).delay(100)}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 24,
          paddingTop: 8,
          paddingBottom: 16,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <LinearGradient
              colors={["#9D6FE8", "#E879A0", "#2DD4BF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: "100%",
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 18 }}>✦</Text>
            </LinearGradient>
          </View>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              color: "#F0EEF8",
              letterSpacing: -0.5,
              fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
            }}
          >
            aura
          </Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <Animated.View
            style={[
              dotStyle,
              {
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                backgroundColor: "rgba(45,212,191,0.12)",
                borderWidth: 1,
                borderColor: "rgba(45,212,191,0.3)",
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 20,
              },
            ]}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: "#2DD4BF",
              }}
            />
            <Text style={{ fontSize: 11, color: "#2DD4BF", fontWeight: "600" }}>
              FREE
            </Text>
          </Animated.View>

          <TouchableOpacity
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: "rgba(255,255,255,0.06)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.1)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 16 }}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}
