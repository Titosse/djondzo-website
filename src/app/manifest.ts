import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Djondzo Escolar",
    short_name: "Djondzo",
    description:
      "Djondzo school management system / Sistema de gestão escolar Djondzo.",
    start_url: "/pt",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#155DFC",
    lang: "pt-MZ",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
