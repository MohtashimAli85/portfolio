/** @type {import('next').NextConfig} */
const nextConfig = {
	typedRoutes: true,
	reactCompiler: true,
	async headers() {
		return [
			{
				source: "/favicon.ico",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=86400, stale-while-revalidate=604800",
					},
				],
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/resume.pdf",
				destination: "/Mohtashim-Ali-Resume.pdf",
				permanent: true,
			},
		];
	},
};

export default nextConfig;
