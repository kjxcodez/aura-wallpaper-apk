import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import { useCallback, useState } from "react";

export function useMediaSave() {
  const [saving, setSaving] = useState(false);

  const saveWallpaper = useCallback(async (url: string): Promise<boolean> => {
    setSaving(true);
    const localUri = FileSystem.cacheDirectory + `aura_${Date.now()}.jpg`;
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync(false, ["photo"]);
      if (status !== "granted") return false;

      const download = await FileSystem.downloadAsync(url, localUri);
      const asset = await MediaLibrary.createAssetAsync(download.uri);

      const albums = await MediaLibrary.getAlbumsAsync();
      const auraAlbum = albums.find((a) => a.title === "Aura");
      if (auraAlbum) {
        await MediaLibrary.addAssetsToAlbumAsync([asset], auraAlbum, false);
      } else {
        await MediaLibrary.createAlbumAsync("Aura", asset, false);
      }

      return true;
    } catch (e) {
      console.error("Save failed:", e);
      return false;
    } finally {
      FileSystem.deleteAsync(localUri, { idempotent: true }).catch(() => {});
      setSaving(false);
    }
  }, []);

  return { saveWallpaper, saving };
}
