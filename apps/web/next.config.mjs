const nextConfig = {
  transpilePackages: [
    "@bob/ai",
    "@bob/generator",
    "@bob/presets",
    "@bob/qa",
    "@bob/shared"
  ],
  experimental: {
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;

