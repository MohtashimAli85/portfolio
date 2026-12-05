import type { Metadata } from "next";
import {
	type ProfileCategories,
	profileCategories,
	profileData,
} from "@/lib/portfolio";
import { capitalize, pageMetadata } from "@/lib/seo";

type Props = {
	params: Promise<{ category: ProfileCategories }>;
};

export function generateStaticParams() {
	return profileCategories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { category } = await params;
	const folders = profileData[category];
	if (!folders) return {};

	const sections = Object.values(folders)
		.map((folder) => folder.name)
		.join(", ");

	return pageMetadata({
		title: `${capitalize(category)} Info`,
		description: `Mohtashim Ali's ${category} profile: ${sections}.`,
		path: `/profile/${category}`,
	});
}

export default function CategoryPage() {
	return <>What you looking for?</>;
}
