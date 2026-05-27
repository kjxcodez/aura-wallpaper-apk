import { ActionButton } from "@/components/shared/ActionButton";
import { Toast } from "@/components/shared/Toast";
import { useMediaSave } from "@/hooks/useMediaSave";
import { useAuraStore, WallpaperItem } from "@/store/useAuraStore";
import React, { useCallback, useState } from "react";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface PreviewActionsProps {
  item: WallpaperItem;
}

interface ToastState {
  visible: boolean;
  message: string;
  type: "success" | "error";
}

export function PreviewActions({ item }: PreviewActionsProps) {
  const insets = useSafeAreaInsets();
  const { toggleFavorite, isFavorite } = useAuraStore();
  const { saveWallpaper, saving } = useMediaSave();
  const [saved, setSaved] = useState(false);
  const fav = isFavorite(item.id);

  const [toast, setToast] = useState<ToastState>({
    visible: false,
    message: "",
    type: "success",
  });

  const showToast = useCallback((message: string, type: "success" | "error" = "success") => {
    setToast({ visible: true, message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleSave = async () => {
    if (saved || saving) return;
    const ok = await saveWallpaper(item.url);
    if (ok) {
      setSaved(true);
      showToast("Wallpaper saved to gallery!");
    } else {
      showToast("Failed to save wallpaper", "error");
    }
  };

  const handleFavorite = () => {
    const wasFav = fav;
    toggleFavorite(item);
    showToast(wasFav ? "Removed from favorites" : "Added to favorites");
  };

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onHide={hideToast}
      />
      <Animated.View
        entering={FadeInUp.duration(500).delay(200)}
        style={{
          position: "absolute",
          bottom: insets.bottom + 16,
          left: 24,
          right: 24,
          zIndex: 10,
          backgroundColor: "rgba(8,8,16,0.7)",
          borderRadius: 24,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.1)",
          paddingVertical: 16,
          paddingHorizontal: 8,
          flexDirection: "row",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <ActionButton
          icon={saved ? "checkmark-circle" : "download"}
          label={saved ? "Saved" : saving ? "Saving..." : "Save"}
          onPress={handleSave}
          color="#2DD4BF"
          active={saved}
        />
        <ActionButton
          icon={fav ? "heart" : "heart-outline"}
          label={fav ? "Favorited" : "Favorite"}
          onPress={handleFavorite}
          color="#E879A0"
          active={fav}
        />
      </Animated.View>
    </>
  );
}
