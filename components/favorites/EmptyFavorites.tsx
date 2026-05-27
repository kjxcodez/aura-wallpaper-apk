import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Platform, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

export function EmptyFavorites() {
  return (
    <Animated.View
      entering={FadeIn.duration(600)}
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 120,
      }}
    >
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: "rgba(245,200,66,0.1)",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        <Ionicons name="heart-outline" size={36} color="rgba(245,200,66,0.4)" />
      </View>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "800",
          color: "#F0EEF8",
          marginBottom: 8,
          fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
        }}
      >
        No Favorites Yet
      </Text>
      <Text
        style={{
          fontSize: 13,
          color: "#6B6B8A",
          textAlign: "center",
          paddingHorizontal: 48,
          lineHeight: 20,
        }}
      >
        Tap the heart on any wallpaper to save it here for easy access
      </Text>
    </Animated.View>
  );
}
