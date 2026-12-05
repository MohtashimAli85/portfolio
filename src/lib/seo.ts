import type { Metadata } from "next";

export const siteUrl = "https://portfolio-mohtashimali85.vercel.app";
export const siteName = "Mohtashim Ali";
export const jobTitle = "Frontend Developer & Platform Architect";
export const siteTitle = `${siteName} — ${jobTitle}`;
export const siteDescription =
	"Frontend developer and platform architect with 4+ years building production web applications with Next.js, React and TypeScript.";
export const siteKeywords = [
	"Mohtashim Ali",
	"Frontend Developer",
	"Platform Architect",
	"Next.js",
	"React",
	"TypeScript",
	"Tailwind CSS",
	"Portfolio",
	"Pakistan",
];
export const githubUrl = "https://github.com/MohtashimAli85";
export const linkedinUrl = "https://www.linkedin.com/in/mohtashim-ali85/";

type SocialImage = {
	url: string;
	width: number;
	height: number;
	alt: string;
};

const defaultOpenGraphImage: SocialImage = {
	url: "/opengraph-image",
	width: 1200,
	height: 630,
	alt: siteTitle,
};

type PageMetadataInput = {
	title: string;
	description: string;
	path: string;
	images?: SocialImage[];
};

export function pageMetadata({
	title,
	description,
	path,
	images = [defaultOpenGraphImage],
}: PageMetadataInput): Metadata {
	const fullTitle = `${title} | ${siteName}`;

	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			type: "website",
			siteName,
			locale: "en_US",
			url: path,
			title: fullTitle,
			description,
			images,
		},
		twitter: {
			card: "summary_large_image",
			title: fullTitle,
			description,
			images: images.map((image) => image.url),
		},
	};
}

export function excerpt(text: string, maxLength = 160) {
	const clean = text.replace(/\*/g, "").replace(/\s+/g, " ").trim();
	if (clean.length <= maxLength) return clean;
	const cut = clean.slice(0, maxLength - 3);
	return `${cut.slice(0, cut.lastIndexOf(" "))}...`;
}

export function capitalize(value: string) {
	return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}
