import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

export function OrbBackground() {
  const orb1 = useSharedValue(0);
  const orb2 = useSharedValue(0);

  useEffect(() => {
    orb1.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 4000 }),
        withTiming(0, { duration: 4000 }),
      ),
      -1,
      false,
    );
    orb2.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 6000 }),
        withTiming(0, { duration: 6000 }),
      ),
      -1,
      false,
    );
  }, []);

  const orb1Style = useAnimatedStyle(() => ({
    opacity: interpolate(orb1.value, [0, 1], [0.15, 0.35]),
    transform: [{ scale: interpolate(orb1.value, [0, 1], [1, 1.3]) }],
  }));

  const orb2Style = useAnimatedStyle(() => ({
    opacity: interpolate(orb2.value, [0, 1], [0.1, 0.25]),
    transform: [{ scale: interpolate(orb2.value, [0, 1], [1.1, 0.8]) }],
  }));

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={[
          orb1Style,
          {
            position: "absolute",
            top: -60,
            right: -80,
            width: 280,
            height: 280,
            borderRadius: 140,
            backgroundColor: "#7B5EA7",
          },
        ]}
      />
      <Animated.View
        style={[
          orb2Style,
          {
            position: "absolute",
            top: 100,
            left: -100,
            width: 320,
            height: 320,
            borderRadius: 160,
            backgroundColor: "#2DD4BF",
          },
        ]}
      />
    </View>
  );
}
