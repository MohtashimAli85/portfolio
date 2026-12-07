import type { Metadata } from "next";
import { Suspense } from "react";
import { TabProvider } from "@/components/ui/tabs";
import repos from "@/data/github-repos.json";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard } from "./components/project-journey";
import { ProjectsBrowser, ProjectsFilter } from "./components/projects-browser";
import { Sidebar } from "./components/sidebar";
import { projectDetails } from "./details";
import type { Project } from "./types";
import { countSkills, getFeaturedProjects, getSkills } from "./utils";

export const metadata: Metadata = pageMetadata({
	title: "Projects",
	description:
		"Projects by Mohtashim Ali: the PromptPrivacy user portal, Solar Hub, Personal Finance and other Next.js, React and Tauri work.",
	path: "/projects",
});

const Projects = () => {
	const items: Project[] = Array.isArray(repos)
		? repos.map((repo, index) => ({ ...repo, id: index + 1 }))
		: [];

	const featured = getFeaturedProjects(items, projectDetails);

	const browser = {
		total: featured.length,
		featured: featured.map((project) => ({
			slug: project.detail.slug,
			skills: getSkills([
				...project.detail.stack,
				...(project.repo?.language ?? []),
			]),
			node: <ProjectCard project={project} />,
		})),
	};

	const counts = countSkills(browser.featured.map(({ skills }) => skills));

	return (
		<TabProvider>
			<div className="min-w-0 md:flex md:h-full md:min-h-0 md:overflow-hidden">
				<Sidebar counts={counts} />
				<div className="relative min-w-0 flex-1 p-6 md:overflow-y-auto">
					<Suspense fallback={<ProjectsBrowser selected={[]} {...browser} />}>
						<ProjectsFilter {...browser} />
					</Suspense>
				</div>
			</div>
		</TabProvider>
	);
};

export default Projects;
