import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { Platform, Text, TextInput, TouchableOpacity } from "react-native";
import Animated, {
    FadeInDown,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

interface QuickGenerateBarProps {
  onGenerate: (prompt: string) => void;
}

export function QuickGenerateBar({ onGenerate }: QuickGenerateBarProps) {
  const [prompt, setPrompt] = useState("");
  const borderAnim = useSharedValue(0);

  const handleFocus = () => {
    borderAnim.value = withTiming(1, { duration: 300 });
  };
  const handleBlur = () => {
    borderAnim.value = withTiming(0, { duration: 300 });
  };

  const borderStyle = useAnimatedStyle(() => ({
    borderColor: `rgba(157,111,232,${interpolate(borderAnim.value, [0, 1], [0.2, 0.8])})`,
  }));

  const handleSubmit = () => {
    if (prompt.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      onGenerate(prompt);
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(600).delay(500)}
      style={[
        borderStyle,
        {
          marginHorizontal: 24,
          borderRadius: 22,
          borderWidth: 1.5,
          backgroundColor: "rgba(20,20,40,0.8)",
          flexDirection: "row",
          alignItems: "center",
          overflow: "hidden",
          paddingLeft: 16,
        },
      ]}
    >
      <Text style={{ fontSize: 18, marginRight: 10 }}>✦</Text>
      <TextInput
        value={prompt}
        onChangeText={setPrompt}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder="Describe your perfect wallpaper..."
        placeholderTextColor="rgba(240,238,248,0.3)"
        style={{
          flex: 1,
          height: 54,
          fontSize: 14,
          color: "#F0EEF8",
          fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
        }}
        returnKeyType="go"
        onSubmitEditing={handleSubmit}
      />
      <TouchableOpacity onPress={handleSubmit} style={{ margin: 6 }}>
        <LinearGradient
          colors={["#9D6FE8", "#E879A0"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 42,
            height: 42,
            borderRadius: 16,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 18, color: "#fff" }}>→</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}
