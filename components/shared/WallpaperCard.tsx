import { buildImageUrl } from "@/services/pollinations";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

interface WallpaperCardProps {
  item: {
    id: string;
    prompt: string;
    seed: number;
    url?: string;
    thumbnailUrl?: string;
  };
  width: number;
  index: number;
}

export function WallpaperCard({ item, width, index }: WallpaperCardProps) {
  const router = useRouter();
  const scale = useSharedValue(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const thumbUrl =
    item.thumbnailUrl || item.url || buildImageUrl(item.prompt, 400, 600, item.seed);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.selectionAsync();
    scale.value = withSequence(withSpring(0.95), withSpring(1));
    router.push({
      pathname: "/wallpaper/[id]",
      params: {
        id: item.id,
        prompt: item.prompt,
        seed: item.seed.toString(),
        ...(item.url && { url: item.url }),
      },
    });
  };

  const height = index % 3 === 0 ? width * 1.4 : width * 1.15;

  return (
    <Animated.View
      entering={FadeIn.duration(400).delay(Math.min(index * 80, 400))}
      style={animStyle}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.9}
        style={{
          width,
          height,
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "#141428",
          marginBottom: 10,
        }}
      >
        {loading && !error && (
          <View
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ActivityIndicator color="#9D6FE8" size="small" />
          </View>
        )}
        <Image
          source={{ uri: thumbUrl }}
          style={{ width: "100%", height: "100%", opacity: loading ? 0 : 1 }}
          resizeMode="cover"
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        />
        {error && (
          <View
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 24 }}>✦</Text>
            <Text style={{ fontSize: 10, color: "#6B6B8A", marginTop: 4 }}>
              Loading...
            </Text>
          </View>
        )}
        <LinearGradient
          colors={["transparent", "rgba(8,8,16,0.85)"]}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "40%",
          }}
        />
        <Text
          style={{
            position: "absolute",
            bottom: 8,
            left: 8,
            right: 8,
            fontSize: 11,
            fontWeight: "600",
            color: "#F0EEF8",
          }}
          numberOfLines={1}
        >
          {item.prompt}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
