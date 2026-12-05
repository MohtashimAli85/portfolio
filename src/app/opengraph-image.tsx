import { ogContentType, ogSize, renderOgImage } from "@/lib/og-image";
import { jobTitle, siteName } from "@/lib/seo";

export const alt = `${siteName} — ${jobTitle}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({
		kicker: "// hi, I'm",
		title: siteName,
		subtitle: jobTitle,
		footer: "Next.js · React · TypeScript",
	});
}
