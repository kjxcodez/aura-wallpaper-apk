import { RESOLUTIONS } from "@/constants/Resolutions";
import { useAuraStore } from "@/store/useAuraStore";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

const RESOLUTION_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  portrait: "phone-portrait",
  landscape: "laptop",
  square: "square",
  ultrawide: "film",
};

export function ResolutionPicker() {
  const { activeResolution, setActiveResolution } = useAuraStore();

  return (
    <Animated.View entering={FadeInDown.duration(500).delay(300)}>
      <View
        style={{
          flexDirection: "row",
          marginHorizontal: 24,
          gap: 8,
        }}
      >
        {RESOLUTIONS.map((res) => {
          const isActive = activeResolution === res.id;
          const iconName = RESOLUTION_ICONS[res.id] || "square";
          return (
            <TouchableOpacity
              key={res.id}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveResolution(res.id);
              }}
              style={{
                flex: 1,
                alignItems: "center",
                paddingVertical: 12,
                borderRadius: 16,
                backgroundColor: isActive
                  ? "rgba(157,111,232,0.15)"
                  : "rgba(20,20,40,0.6)",
                borderWidth: 1,
                borderColor: isActive ? "#9D6FE8" : "rgba(255,255,255,0.08)",
              }}
            >
              <Ionicons
                name={iconName}
                size={18}
                color={isActive ? "#9D6FE8" : "#6B6B8A"}
              />
              <Text
                style={{
                  fontSize: 10,
                  marginTop: 4,
                  fontWeight: isActive ? "700" : "500",
                  color: isActive ? "#9D6FE8" : "#6B6B8A",
                }}
              >
                {res.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </Animated.View>
  );
}
