import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import Layout from "../components/layout";

const fira_code = Fira_Code({
	subsets: ["latin"],
	weight: ["300", "400", "500", "700"],
});

const description =
	"Senior Frontend Developer & Team Lead with 4+ years building production Next.js, TypeScript, and Tailwind CSS platforms.";

export const metadata: Metadata = {
	title: {
		default: "Mohtashim Ali — Senior Frontend Developer",
		template: "%s | Mohtashim Ali",
	},
	description,
	openGraph: {
		title: "Mohtashim Ali — Senior Frontend Developer",
		description,
		type: "website",
	},
	twitter: {
		card: "summary",
		title: "Mohtashim Ali — Senior Frontend Developer",
		description,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${fira_code.className}`}>
				<Layout>{children}</Layout>
			</body>
		</html>
	);
}
