import React from "react";
import { Platform, Text, TextInput, View } from "react-native";
import Animated, {
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface PromptInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export function PromptInput({ value, onChangeText }: PromptInputProps) {
  const borderAnim = useSharedValue(0);

  const handleFocus = () => {
    borderAnim.value = withTiming(1, { duration: 300 });
  };
  const handleBlur = () => {
    borderAnim.value = withTiming(0, { duration: 300 });
  };

  const borderStyle = useAnimatedStyle(() => ({
    borderColor: `rgba(157,111,232,${interpolate(borderAnim.value, [0, 1], [0.2, 0.7])})`,
  }));

  return (
    <Animated.View
      entering={FadeInDown.duration(500).delay(100)}
      style={[
        borderStyle,
        {
          marginHorizontal: 24,
          borderRadius: 20,
          borderWidth: 1.5,
          backgroundColor: "rgba(20,20,40,0.8)",
          padding: 16,
        },
      ]}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder="Describe your dream wallpaper..."
        placeholderTextColor="rgba(240,238,248,0.3)"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        style={{
          minHeight: 100,
          fontSize: 15,
          color: "#F0EEF8",
          lineHeight: 22,
          fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
        }}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          marginTop: 8,
        }}
      >
        <Text style={{ fontSize: 11, color: "#6B6B8A" }}>
          {value.length}/500
        </Text>
      </View>
    </Animated.View>
  );
}
