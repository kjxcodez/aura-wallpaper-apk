import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Text } from "react-native";
import Animated, {
  FadeInUp,
  FadeOutUp
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  visible: boolean;
  onHide: () => void;
}

const COLORS = {
  success: { bg: "rgba(45,212,191,0.92)", icon: "checkmark-circle" as const },
  error: { bg: "rgba(239,68,68,0.92)", icon: "close-circle" as const },
};

export function Toast({
  message,
  type = "success",
  visible,
  onHide,
}: ToastProps) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onHide, 2500);
      return () => clearTimeout(timer);
    }
  }, [visible, onHide]);

  if (!visible) return null;

  const { bg, icon } = COLORS[type];

  return (
    <Animated.View
      entering={FadeInUp.duration(300)}
      exiting={FadeOutUp.duration(300)}
      style={{
        position: "absolute",
        top: insets.top + 12,
        left: 24,
        right: 24,
        zIndex: 100,
        backgroundColor: bg,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      <Ionicons name={icon} size={20} color="#fff" />
      <Text style={{ color: "#fff", fontSize: 14, fontWeight: "600", flex: 1 }}>
        {message}
      </Text>
    </Animated.View>
  );
}
