import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { Platform, Text, View } from "react-native";

interface TabIconProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  focused: boolean;
  accentColor: string;
}

function TabIcon({ icon, label, focused, accentColor }: TabIconProps) {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 6,
        width: 60,
      }}
    >
      {focused && (
        <View
          style={{
            position: "absolute",
            top: -2,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: accentColor + "22",
            alignItems: "center",
            justifyContent: "center",
          }}
        />
      )}
      <Ionicons
        name={icon}
        size={focused ? 22 : 20}
        color={focused ? accentColor : "rgba(240,238,248,0.4)"}
      />
      <Text
        style={{
          fontSize: 10,
          marginTop: 2,
          fontWeight: focused ? "700" : "400",
          color: focused ? accentColor : "rgba(240,238,248,0.4)",
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          borderTopWidth: 0,
          elevation: 0,
          height: Platform.OS === "ios" ? 88 : 72,
          backgroundColor: "transparent",
        },
        tabBarBackground: () => (
          <View style={{ flex: 1 }}>
            {Platform.OS === "ios" ? (
              <BlurView
                intensity={80}
                tint="dark"
                style={{
                  flex: 1,
                  borderTopWidth: 1,
                  borderTopColor: "rgba(255,255,255,0.08)",
                }}
              />
            ) : (
              <View
                style={{
                  flex: 1,
                  backgroundColor: "rgba(8,8,16,0.95)",
                  borderTopWidth: 1,
                  borderTopColor: "rgba(255,255,255,0.08)",
                }}
              />
            )}
          </View>
        ),
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon="sparkles"
              label="Home"
              focused={focused}
              accentColor="#9D6FE8"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="generate"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon="color-wand"
              label="Create"
              focused={focused}
              accentColor="#E879A0"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="gallery"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon="grid"
              label="Gallery"
              focused={focused}
              accentColor="#2DD4BF"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon="heart"
              label="Saved"
              focused={focused}
              accentColor="#F5C842"
            />
          ),
        }}
      />
    </Tabs>
  );
}
