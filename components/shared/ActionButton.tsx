import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

interface ActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  color?: string;
  active?: boolean;
}

export function ActionButton({
  icon,
  label,
  onPress,
  color = "#F0EEF8",
  active = false,
}: ActionButtonProps) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSequence(withSpring(0.85), withSpring(1));
    onPress();
  };

  return (
    <Animated.View style={[animStyle, { alignItems: "center" }]}>
      <TouchableOpacity
        onPress={handlePress}
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: active ? color + "25" : "rgba(255,255,255,0.1)",
          borderWidth: 1,
          borderColor: active ? color + "50" : "rgba(255,255,255,0.15)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name={icon} size={22} color={active ? color : "#F0EEF8"} />
      </TouchableOpacity>
      <Text style={{ fontSize: 10, color: "#6B6B8A", marginTop: 6 }}>
        {label}
      </Text>
    </Animated.View>
  );
}
