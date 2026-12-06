import type { Metadata, Viewport } from "next";
import { Fira_Code } from "next/font/google";
import Script from "next/script";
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
		<html lang="en" suppressHydrationWarning>
			<body className={`${fira_code.className}`}>
				<Layout>{children}</Layout>
				<Script
					src="https://cloud.umami.is/script.js"
					data-website-id="bdb27575-2a62-48a5-8e06-47545a5af55a"
					data-domains="mohtashim-ali.netlify.app,mohtashimali.is-a.dev"
					strategy="afterInteractive"
				/>
			</body>
		</html>
	);
}
