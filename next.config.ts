import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NETLIFY === "true" ? undefined : "standalone",
  images: {
    // As imagens dos projetos ficam em /public/projects/*.
    // Para usar imagens hospedadas fora, libere o domínio aqui:
    // remotePatterns: [{ protocol: "https", hostname: "exemplo.com" }],
    remotePatterns: [],
  },
};

export default nextConfig;
