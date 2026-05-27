import { buildImageUrl } from "@/services/pollinations";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Dimensions,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

interface DailyDropCardProps {
  title: string;
  prompt: string;
  seed: number;
  onPress: () => void;
}

export function DailyDropCard({
  title,
  prompt,
  seed,
  onPress,
}: DailyDropCardProps) {
  const scale = useSharedValue(1);
  const imageUrl = buildImageUrl(prompt, 800, 1200, seed);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    scale.value = withSequence(withSpring(0.97), withSpring(1));
    onPress();
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(700).delay(200)}
      style={animStyle}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.95}
        style={{ marginHorizontal: 24, borderRadius: 28, overflow: "hidden" }}
      >
        <View
          style={{
            height: SCREEN_HEIGHT * 0.42,
            borderRadius: 28,
            overflow: "hidden",
            backgroundColor: "#141428",
          }}
        >
          <Image
            source={{ uri: imageUrl }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />

          <LinearGradient
            colors={["transparent", "rgba(8,8,16,0.5)", "rgba(8,8,16,0.92)"]}
            locations={[0.3, 0.65, 1]}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "70%",
            }}
          />

          <View style={{ position: "absolute", top: 16, left: 16 }}>
            <LinearGradient
              colors={["#9D6FE8", "#E879A0"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "700",
                  color: "#fff",
                  letterSpacing: 0.8,
                }}
              >
                DAILY DROP
              </Text>
            </LinearGradient>
          </View>

          <View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: 20,
            }}
          >
            <Text
              style={{
                fontSize: 26,
                fontWeight: "800",
                color: "#F0EEF8",
                marginBottom: 4,
                letterSpacing: -0.5,
                fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
              }}
            >
              {title}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "rgba(240,238,248,0.6)",
                marginBottom: 16,
              }}
              numberOfLines={1}
            >
              {prompt}
            </Text>

            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity
                onPress={onPress}
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 22,
                  overflow: "hidden",
                }}
              >
                <LinearGradient
                  colors={["#9D6FE8", "#E879A0"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    width: "100%",
                    height: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row",
                    gap: 6,
                  }}
                >
                  <Text
                    style={{ fontSize: 13, fontWeight: "700", color: "#fff" }}
                  >
                    Set Wallpaper
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
                }
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: "rgba(255,255,255,0.12)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.2)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 18 }}>↓</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
                }
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: "rgba(232,121,160,0.15)",
                  borderWidth: 1,
                  borderColor: "rgba(232,121,160,0.3)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 18 }}>♡</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}
