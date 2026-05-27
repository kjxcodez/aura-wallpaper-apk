import { PreviewActions } from "@/components/preview/PreviewActions";
import { PreviewHeader } from "@/components/preview/PreviewHeader";
import { buildImageUrl } from "@/services/pollinations";
import { getThumbnailUrl } from "@/services/pollinations";
import { WallpaperItem } from "@/store/useAuraStore";
import { useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, Image, StatusBar, View } from "react-native";

export default function WallpaperPreview() {
  const { id, prompt, seed, url } = useLocalSearchParams<{
    id: string;
    prompt: string;
    seed: string;
    url?: string;
  }>();

  const [loading, setLoading] = useState(true);
  const seedNum = parseInt(seed || "0", 10);

  const imageUrl = useMemo(() => {
    if (url) return url;
    return buildImageUrl(prompt || "", 1080, 1920, seedNum);
  }, [url, prompt, seedNum]);

  const thumbUrl = useMemo(() => {
    return getThumbnailUrl(prompt || "", seedNum);
  }, [prompt, seedNum]);

  const item: WallpaperItem = useMemo(
    () => ({
      id: id || `preview-${seedNum}`,
      prompt: prompt || "",
      url: imageUrl,
      thumbnailUrl: thumbUrl,
      seed: seedNum,
      createdAt: Date.now(),
    }),
    [id, prompt, imageUrl, thumbUrl, seedNum],
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#080810" }}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {loading && (
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 5,
          }}
        >
          <ActivityIndicator color="#9D6FE8" size="large" />
        </View>
      )}

      <Image
        source={{ uri: imageUrl }}
        style={{ width: "100%", height: "100%", opacity: loading ? 0.3 : 1 }}
        resizeMode="cover"
        onLoad={() => setLoading(false)}
      />

      <PreviewHeader />
      <PreviewActions item={item} />
    </View>
  );
}
