# Aura — Push Notifications & OTA Updates Guide

> A beginner-friendly guide for setting up remote push notifications and over-the-air updates in your Expo/React Native app.

---

## Table of Contents

1. [What You Already Have](#1-what-you-already-have)
2. [Remote Push Notifications with Expo](#2-remote-push-notifications-with-expo)
3. [Firebase Cloud Messaging (Advanced)](#3-firebase-cloud-messaging-advanced)
4. [OTA Updates with EAS Update](#4-ota-updates-with-eas-update)
5. [Quick Reference Commands](#5-quick-reference-commands)

---

## 1. What You Already Have

Your app already has these pieces in place:

- **`expo-notifications`** installed and configured in `app.json` plugins
- **Local notification** — a daily 9am "Daily Drop" reminder in `services/notifications.ts`
- **Notification handler** — configured to show alerts, banners, and list items
- **Android permissions** — set up in `app.json`
- **EAS project** — linked with projectId `044f3186-4cb6-4486-901e-a7ac612fed0c`

What's missing: **getting a push token**, **sending remote notifications**, and **OTA updates**.

---

## 2. Remote Push Notifications with Expo

### How It Works

```
Your Server → Expo Push Service → APNs (iOS) / FCM (Android) → User's Device
```

Expo provides a free push notification service. You send a JSON payload to Expo's API with a device's push token, and Expo delivers it via Apple/Google.

### Step 1: Get the Push Token

Add this to `services/notifications.ts`:

```typescript
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";

export async function registerForPushNotifications(): Promise<string | null> {
  // Push notifications only work on physical devices
  if (!Device.isDevice) {
    console.log("Push notifications require a physical device");
    return null;
  }

  // Check/request permissions
  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;

  if (existing !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    console.log("Permission not granted for push notifications");
    return null;
  }

  // Get the Expo push token
  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  const tokenData = await Notifications.getExpoPushTokenAsync({ projectId });

  console.log("Expo Push Token:", tokenData.data);
  return tokenData.data; // Looks like: "ExponentPushToken[xxxxxx]"
}
```

### Step 2: Register on App Launch

In `app/_layout.tsx`, call registration on mount:

```typescript
import { registerForPushNotifications } from "@/services/notifications";
import { useEffect } from "react";

export default function RootLayout() {
  useEffect(() => {
    registerForPushNotifications().then((token) => {
      if (token) {
        // TODO: Send this token to your backend to store it
        console.log("Push token:", token);
      }
    });
  }, []);

  // ... rest of your layout
}
```

### Step 3: Send a Notification (from your server or a tool)

**Using cURL (for testing):**

```bash
curl -X POST https://exp.host/--/api/v2/push/send \
  -H "Content-Type: application/json" \
  -d '{
    "to": "ExponentPushToken[your-token-here]",
    "title": "New Wallpaper Pack!",
    "body": "Check out the new Cyberpunk collection",
    "data": { "screen": "gallery" }
  }'
```

**Using Node.js (for a backend):**

```javascript
// npm install expo-server-sdk
const { Expo } = require("expo-server-sdk");
const expo = new Expo();

async function sendPushNotification(pushToken, title, body, data = {}) {
  if (!Expo.isExpoPushToken(pushToken)) {
    console.error("Invalid Expo push token:", pushToken);
    return;
  }

  const message = {
    to: pushToken,
    sound: "default",
    title,
    body,
    data,
  };

  const chunks = expo.chunkPushNotifications([message]);
  for (const chunk of chunks) {
    const ticketChunk = await expo.sendPushNotificationsAsync(chunk);
    console.log(ticketChunk);
  }
}

// Example: notify user about new wallpaper
sendPushNotification(
  "ExponentPushToken[abc123]",
  "New Wallpaper Pack!",
  "10 new Cyberpunk wallpapers just dropped",
  { screen: "gallery", category: "cyberpunk" },
);
```

### Step 4: Handle Notification Taps (Navigate to a Screen)

In `app/_layout.tsx`:

```typescript
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    // Handle notification tap when app is in background/killed
    const sub = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;

        if (data.screen === "gallery") {
          router.push("/(tabs)/gallery");
        } else if (data.screen === "wallpaper" && data.id) {
          router.push(`/wallpaper/${data.id}`);
        }
      },
    );

    return () => sub.remove();
  }, []);

  // ... rest of layout
}
```

### Where to Store Tokens (Backend Options)

You need a server to store push tokens and send notifications. Simplest options:

| Service                                  | Difficulty | Cost                     |
| ---------------------------------------- | ---------- | ------------------------ |
| **Supabase** (Postgres + Edge Functions) | Easy       | Free tier                |
| **Firebase Firestore** + Cloud Functions | Medium     | Free tier                |
| **Simple Express.js** on Render/Railway  | Medium     | Free tier                |
| **Expo Push API directly** (no backend)  | Easiest    | Free (manual sends only) |

For starting out, you can test by manually calling the Expo Push API with cURL using the token logged to your console.

---

## 3. Firebase Cloud Messaging (Advanced)

Use FCM directly when you need:

- **Topic-based notifications** (e.g., subscribe users to "cyberpunk-wallpapers" topic)
- **Rich notifications** with images
- **Analytics** on notification engagement
- **More control** over delivery

### When to Use FCM vs Expo Push

| Feature                    | Expo Push | FCM Direct         |
| -------------------------- | --------- | ------------------ |
| Setup complexity           | Very easy | Medium             |
| Topic subscriptions        | No        | Yes                |
| Rich media in notification | Limited   | Full support       |
| Analytics                  | Basic     | Detailed           |
| Cost                       | Free      | Free (with limits) |

### Setup (when you're ready)

1. Create a Firebase project at https://console.firebase.google.com
2. Download `google-services.json` → put in project root
3. Add to `app.json`:

```json
{
  "expo": {
    "android": {
      "googleServicesFile": "./google-services.json"
    },
    "plugins": [
      "@react-native-firebase/app",
      "@react-native-firebase/messaging"
    ]
  }
}
```

4. Install packages:

```bash
npx expo install @react-native-firebase/app @react-native-firebase/messaging
```

5. Use topics for group notifications:

```typescript
import messaging from "@react-native-firebase/messaging";

// Subscribe user to a topic
await messaging().subscribeToTopic("new-wallpapers");

// On your server, send to topic:
// POST https://fcm.googleapis.com/fcm/send
// { "to": "/topics/new-wallpapers", "notification": { ... } }
```

---

## 4. OTA Updates with EAS Update

### What Are OTA Updates?

OTA (Over-The-Air) updates let you push JavaScript/asset changes to users **without rebuilding through the app store**. When a user opens the app, it checks for updates and downloads the new JS bundle in the background.

**What CAN be updated OTA:**

- JavaScript/TypeScript code changes
- New screens, components, styles
- Image assets
- Bug fixes

**What CANNOT be updated OTA (needs a new build):**

- New native modules (e.g., adding `expo-camera`)
- `app.json` config changes (icon, splash, permissions)
- Native code in `android/` or `ios/`

### Step 1: Install expo-updates

```bash
npx expo install expo-updates
```

### Step 2: Configure `app.json`

Add the updates config:

```json
{
  "expo": {
    "runtimeVersion": {
      "policy": "appVersion"
    },
    "updates": {
      "url": "https://u.expo.dev/044f3186-4cb6-4486-901e-a7ac612fed0c"
    }
  }
}
```

The `runtimeVersion` with `"policy": "appVersion"` means updates are tied to your app version. When you change the app version in `app.json`, old updates won't apply to the new version.

### Step 3: Configure `eas.json` Channels

Update your `eas.json` to add channel names:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "channel": "development",
      "android": { "buildType": "apk" }
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview",
      "android": { "buildType": "apk" }
    },
    "production": {
      "autoIncrement": true,
      "channel": "production",
      "android": { "buildType": "apk" }
    }
  }
}
```

### Step 4: Publish an Update

After making code changes (no native changes):

```bash
# Publish to production channel
eas update --branch production --message "Fixed gallery loading bug"

# Publish to preview channel (for testing)
eas update --branch preview --message "Testing new feature"
```

### Step 5: Check for Updates in the App (Optional)

By default, the app checks for updates on launch. For manual control:

```typescript
import * as Updates from "expo-updates";

async function checkForUpdate() {
  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable) {
      await Updates.fetchUpdateAsync();
      // Restart to apply
      await Updates.reloadAsync();
    }
  } catch (e) {
    console.log("Update check failed:", e);
  }
}
```

### Update Workflow

```
1. Make code changes locally
2. Test with `npx expo start`
3. Commit and push to git
4. Run: eas update --branch production --message "description"
5. Users get the update next time they open the app
```

### Rollback

If an update has issues:

```bash
# List recent updates
eas update:list

# Roll back by publishing the previous branch point
eas update --branch production --message "Rollback: reverting bad update"
```

---

## 5. Quick Reference Commands

```bash
# === BUILD ===
eas build --platform android --profile production    # Production APK
eas build --platform android --profile preview       # Preview APK

# === OTA UPDATES ===
eas update --branch production --message "fix: ..."  # Push JS update to production
eas update --branch preview --message "feat: ..."    # Push to preview
eas update:list                                       # See recent updates

# === NOTIFICATIONS (testing) ===
# 1. Get your push token from console.log on app launch
# 2. Send test notification:
curl -X POST https://exp.host/--/api/v2/push/send \
  -H "Content-Type: application/json" \
  -d '{
    "to": "ExponentPushToken[YOUR_TOKEN]",
    "title": "Test",
    "body": "Hello from Aura!"
  }'

# === USEFUL ===
npx expo start                    # Start dev server
npx expo prebuild --clean         # Regenerate native projects
eas whoami                        # Check logged-in EAS account
eas project:info                  # See project details
```

---

## Next Steps

1. **Immediate**: Run `eas update` after your next code change to test OTA
2. **This week**: Add push token registration to `_layout.tsx` and log it
3. **When ready for a backend**: Set up Supabase (free) to store tokens and send notifications
4. **Later**: Add FCM for topic-based notifications (e.g., "new wallpaper pack" alerts)
