import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileContent } from "@/components/ui/file";
import {
	allProfileSlugs,
	type ProfileCategories,
	profileItemMap,
} from "@/lib/portfolio";
import { capitalize, excerpt, pageMetadata } from "@/lib/seo";

type Props = {
	params: Promise<{ category: ProfileCategories; slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
	return allProfileSlugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { category, slug } = await params;

	const item = profileItemMap[category]?.[slug];
	if (!item) return {};

	return pageMetadata({
		title: `${item.title} (${capitalize(category)})`,
		description: excerpt(item.content),
		path: `/profile/${category}/${slug}`,
	});
}

export default async function Page({ params }: Props) {
	const { category, slug } = await params;

	const item = profileItemMap[category][slug];
	const links = item?.links;
	const related = item?.related;

	return (
		<>
			<FileContent>{item?.content}</FileContent>
			{links && links.length > 0 && (
				<div className="mt-6 space-y-3 border-t border-theme-stroke pt-6">
					<p className="font-mono text-sm text-theme-foreground/80">
						{"//"} recognized publicly by Spark AI
					</p>
					<div className="flex flex-wrap gap-3">
						{links.map((link) => (
							<Button key={link.url} variant="secondary" asChild>
								<a
									href={link.url}
									target="_blank"
									rel="noreferrer"
									className="text-sm"
								>
									{link.label}
								</a>
							</Button>
						))}
					</div>
				</div>
			)}
			{related && related.length > 0 && (
				<div className="mt-6 space-y-3 border-t border-theme-stroke pt-6">
					<p className="font-mono text-sm text-theme-foreground/80">
						{"//"} related
					</p>
					<div className="flex flex-wrap gap-3">
						{related.map((link) => (
							<Button key={link.href} variant="secondary" asChild>
								<Link href={link.href} className="text-sm">
									{link.label}
								</Link>
							</Button>
						))}
					</div>
				</div>
			)}
		</>
	);
}
