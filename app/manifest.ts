import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "딸깍 - 인생 손해 디버프 진단",
    short_name: "딸깍",
    description:
      "내 인생에 걸린 디버프를 알아보자",

    start_url: "/",
    scope: "/",

    display: "standalone",
    orientation: "portrait",

    background_color: "#FFFFFF",
    theme_color: "#25CC20",

    lang: "ko-KR",

    icons: [
      {
        src: "/images/로고.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/로고.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}