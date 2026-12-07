export const COPY = {
	featuredProjects: "_featured-projects",
	viewProject: "view-project",
	project: "Project",
	details: "details",
	github: "github",
	live: "live",
	console: "open-app",
	download: "download",
	docs: "docs",
	backToProjects: "_projects",
	highlights: "highlights",
	stack: "stack",
	gallery: "gallery",
	clearFilters: "clear-filters",
	earlyWork: "// early work and challenges →",
	noMatches: "// no projects match these skills",
} as const;

export const FOCUS_RING =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

export const PROJECT_NAME_PREFIX = "_";

export function formatProjectName(name: string, withComment = false) {
	const slug = `${PROJECT_NAME_PREFIX}${name}`;
	return withComment ? `// ${slug}` : slug;
}

export function formatProjectCount(count: number) {
	return `${count} ${count === 1 ? "project" : "projects"}`;
}
