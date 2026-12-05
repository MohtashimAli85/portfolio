import type { MetadataRoute } from "next";
import { projectSlugs } from "@/app/projects/details";
import { allProfileSlugs } from "@/lib/portfolio";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	const staticRoutes: MetadataRoute.Sitemap = [
		{ url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
		{
			url: `${siteUrl}/projects`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${siteUrl}/profile`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.6,
		},
		{
			url: `${siteUrl}/contact-me`,
			lastModified,
			changeFrequency: "yearly",
			priority: 0.5,
		},
	];

	const profileRoutes: MetadataRoute.Sitemap = allProfileSlugs.map(
		({ category, slug }) => ({
			url: `${siteUrl}/profile/${category}/${slug}`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.6,
		}),
	);

	const projectRoutes: MetadataRoute.Sitemap = projectSlugs.map((slug) => ({
		url: `${siteUrl}/projects/${slug}`,
		lastModified,
		changeFrequency: "monthly",
		priority: 0.8,
	}));

	return [...staticRoutes, ...projectRoutes, ...profileRoutes];
}
