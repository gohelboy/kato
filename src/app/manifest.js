export default function manifest() {
  return {
    name: "Kato — Fish Market Map",
    short_name: "Kato",
    description:
      "Find fresh fish at local katos near you. Owners list prices, buyers discover and call instantly.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    categories: ["food", "shopping", "navigation"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
