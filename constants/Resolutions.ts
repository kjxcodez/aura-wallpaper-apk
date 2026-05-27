export interface Resolution {
  id: string;
  label: string;
  width: number;
  height: number;
  icon: string;
}

export const RESOLUTIONS: Resolution[] = [
  { id: "portrait", label: "Portrait", width: 1080, height: 1920, icon: "📱" },
  { id: "landscape", label: "Landscape", width: 1920, height: 1080, icon: "🖥" },
  { id: "square", label: "Square", width: 1080, height: 1080, icon: "⬛" },
  { id: "ultrawide", label: "Ultra", width: 2560, height: 1080, icon: "🎬" },
];
