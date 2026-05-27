import React from "react";
import { FlatList, useWindowDimensions } from "react-native";
import { WallpaperCard } from "./WallpaperCard";

interface WallpaperGridItem {
  id: string;
  prompt: string;
  seed: number;
  url?: string;
  thumbnailUrl?: string;
}

interface WallpaperGridProps {
  items: WallpaperGridItem[];
  ListHeaderComponent?: React.ReactElement;
  ListEmptyComponent?: React.ReactElement;
}

export function WallpaperGrid({
  items,
  ListHeaderComponent,
  ListEmptyComponent,
}: WallpaperGridProps) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 48 - 10) / 2;

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{
        gap: 10,
        paddingHorizontal: 24,
      }}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      renderItem={({ item, index }) => (
        <WallpaperCard item={item} width={cardWidth} index={index} />
      )}
    />
  );
}
