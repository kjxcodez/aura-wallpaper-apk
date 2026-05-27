import { TRENDING, TrendingItem } from "@/constants/CuratedWallpapers";
import { buildImageUrl } from "@/services/pollinations";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface TrendingGridProps {
  onPress: (item: TrendingItem) => void;
}

export function TrendingGrid({ onPress }: TrendingGridProps) {
  return (
    <Animated.View entering={FadeInDown.duration(600).delay(700)}>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 10,
          marginHorizontal: 24,
        }}
      >
        {TRENDING.map((item, i) => {
          const imgUrl = buildImageUrl(item.prompt, 400, 600, item.seed);
          const isWide = i === 0 || i === 3;
          const width = isWide
            ? (SCREEN_WIDTH - 58) * 0.62
            : (SCREEN_WIDTH - 58) * 0.38;
          const height = isWide ? 180 : 160;

          return (
            <TouchableOpacity
              key={item.seed}
              activeOpacity={0.88}
              onPress={() => {
                Haptics.selectionAsync();
                onPress(item);
              }}
              style={{
                width,
                height,
                borderRadius: 18,
                overflow: "hidden",
                backgroundColor: "#141428",
              }}
            >
              <Image
                source={{ uri: imgUrl }}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
              <LinearGradient
                colors={["transparent", "rgba(8,8,16,0.8)"]}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "50%",
                }}
              />
              <Text
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 10,
                  fontSize: 11,
                  fontWeight: "700",
                  color: "#F0EEF8",
                  letterSpacing: 0.3,
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </Animated.View>
  );
}
