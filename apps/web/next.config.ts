import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Código compartilhado entre o site e o futuro app de celular.
  transpilePackages: ["@gestao/compartilhado"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
