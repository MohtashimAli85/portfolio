import { ogContentType, ogSize, renderOgImage } from "@/lib/og-image";
import { siteName } from "@/lib/seo";
import { getProjectDetail, projectSlugs } from "../details";

type Props = {
	params: Promise<{ slug: string }>;
};

export const alt = "Project by Mohtashim Ali";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
	return projectSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: Props) {
	const { slug } = await params;
	const detail = getProjectDetail(slug);

	return renderOgImage({
		kicker: "// project",
		title: detail?.title ?? "Project",
		subtitle: detail?.tagline ?? "",
		footer: `${siteName} · ${detail?.stack.slice(0, 3).join(" · ") ?? ""}`,
		titleSize: detail && detail.title.length > 24 ? 64 : 84,
	});
}
