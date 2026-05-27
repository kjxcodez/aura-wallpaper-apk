import "@/global.css";
import {
  registerForPushNotificationsAsync,
  scheduleDailyDropNotification,
} from "@/services/notifications";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { Stack } from "expo-router";
import * as Updates from "expo-updates";
import { useEffect } from "react";
import { Platform, StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    registerForPushNotificationsAsync();
    scheduleDailyDropNotification();

    // Check for OTA updates in production
    if (!__DEV__) {
      Updates.checkForUpdateAsync()
        .then((update) => {
          if (update.isAvailable) {
            return Updates.fetchUpdateAsync().then(() => Updates.reloadAsync());
          }
        })
        .catch((e) => console.log("Update check failed:", e));
    }
  }, []);

  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data as Record<
          string,
          string
        >;
        if (!data?.screen) return;

        if (data.screen === "gallery") {
          router.push("/(tabs)/gallery");
        } else if (data.screen === "favorites") {
          router.push("/(tabs)/favorites");
        } else if (data.screen === "wallpaper" && data.id) {
          router.push({
            pathname: "/wallpaper/[id]",
            params: {
              id: data.id,
              prompt: data.prompt || "",
              seed: data.seed || "0",
            },
          });
        }
      },
    );

    return () => sub.remove();
  }, [router]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="#080810" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#080810" },
            animation: "fade_from_bottom",
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="wallpaper/[id]"
            options={{
              presentation: "modal",
              animation: "slide_from_bottom",
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
