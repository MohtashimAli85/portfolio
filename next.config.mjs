/** @type {import('next').NextConfig} */
const nextConfig = {
	typedRoutes: true,
	reactCompiler: true,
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
