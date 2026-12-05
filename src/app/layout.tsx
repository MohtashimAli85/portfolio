import type { Metadata, Viewport } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import {
	siteDescription,
	siteKeywords,
	siteName,
	siteTitle,
	siteUrl,
} from "@/lib/seo";
import Layout from "../components/layout";

const fira_code = Fira_Code({
	subsets: ["latin"],
	weight: ["300", "400", "500", "700"],
});

export const viewport: Viewport = {
	themeColor: "#020618",
};

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: siteTitle,
		template: `%s | ${siteName}`,
	},
	description: siteDescription,
	applicationName: siteName,
	keywords: siteKeywords,
	authors: [{ name: siteName, url: siteUrl }],
	creator: siteName,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		siteName,
		locale: "en_US",
		url: "/",
		title: siteTitle,
		description: siteDescription,
	},
	twitter: {
		card: "summary_large_image",
		title: siteTitle,
		description: siteDescription,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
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
