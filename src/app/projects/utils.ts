import type { IconKey } from "./components/sidebar";
import { STAGE_ORDER } from "./constants";
import type {
	FeaturedProject,
	Project,
	ProjectDetail,
	ProjectStage,
} from "./types";

const HTML_CSS_LANGS = new Set(["html", "css", "scss"]);
const JS_LANGS = new Set(["javascript", "typescript"]);

function normalizeLanguage(language: string): string {
	return language.toLowerCase();
}

export function getProjectStage(project: Project): ProjectStage {
	if (project.stage) return project.stage;

	const langs = (project.language ?? []).map(normalizeLanguage);

	if (langs.some((l) => l === "next")) return "next";
	if (langs.some((l) => l === "react" || l === "react-dom")) return "react";
	if (langs.some((l) => JS_LANGS.has(l))) return "javascript";
	if (langs.every((l) => HTML_CSS_LANGS.has(l))) return "html-css";

	return "html-css";
}

export function splitFeatured(projects: Project[], details: ProjectDetail[]) {
	const reposByName = new Map(
		projects.map((project) => [project.name, project]),
	);
	const featuredSlugs = new Set(details.map((detail) => detail.slug));

	const featured: FeaturedProject[] = details.map((detail, index) => ({
		id: index + 1,
		detail,
		repo: reposByName.get(detail.slug),
	}));
	const archive = projects.filter(
		(project) => !project.featured && !featuredSlugs.has(project.name),
	);

	return { featured, archive };
}

export function filterBySkills(projects: Project[], skills?: string) {
	if (!skills) return projects;
	return projects.filter((item) =>
		item.language?.some((language) =>
			skills.includes(normalizeLanguage(language)),
		),
	);
}

export function groupByStage(
	projects: Project[],
): Map<ProjectStage, Project[]> {
	const grouped = new Map<ProjectStage, Project[]>();

	for (const stage of STAGE_ORDER) {
		grouped.set(stage, []);
	}

	for (const project of projects) {
		const stage = getProjectStage(project);
		grouped.get(stage)?.push(project);
	}

	return grouped;
}

const STACK_ICON_RULES: Array<[IconKey, RegExp]> = [
	["typescript", /typescript/],
	["javascript", /javascript/],
	["react", /\breact\b/],
	["next", /next\.?js/],
];

export function getStackIcons(stack: string[]): IconKey[] {
	const text = stack.join(" ").toLowerCase();
	const icons = STACK_ICON_RULES.filter(([, rule]) => rule.test(text)).map(
		([key]) => key,
	);
	return icons.includes("typescript")
		? icons.filter((key) => key !== "javascript")
		: icons;
}

export function getCardSpan(index: number, total: number) {
	const isLast = index === total - 1;
	const twoUp =
		total % 2 === 1 && isLast ? "@2xl:col-span-6" : "@2xl:col-span-3";
	const remainder = total % 3;
	const threeUp =
		remainder === 1 && isLast
			? "@5xl:col-span-6"
			: remainder === 2 && index >= total - 2
				? "@5xl:col-span-3"
				: "@5xl:col-span-2";
	return `${twoUp} ${threeUp}`;
}
