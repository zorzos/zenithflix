/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		loader: "default",
		minimumCacheTTL: 60,
		remotePatterns: [new URL("https://image.tmdb.org/**")],
	},
};

module.exports = nextConfig;
