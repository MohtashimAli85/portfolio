import type { Metadata } from "next";
import { Suspense } from "react";
import { TabProvider } from "@/components/ui/tabs";
import repos from "@/data/github-repos.json";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard, ProjectJourneyItem } from "./components/project-journey";
import { ProjectsBrowser, ProjectsFilter } from "./components/projects-browser";
import { Sidebar } from "./components/sidebar";
import { STAGES } from "./constants";
import { projectDetails } from "./details";
import type { Project } from "./types";
import { countSkills, getSkills, groupByStage, splitFeatured } from "./utils";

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

	const { featured, archive } = splitFeatured(items, projectDetails);
	const groupedArchive = groupByStage(archive);

	const browser = {
		total: featured.length + archive.length,
		featured: featured.map((project) => ({
			slug: project.detail.slug,
			skills: getSkills([
				...project.detail.stack,
				...(project.repo?.language ?? []),
			]),
			node: <ProjectCard project={project} />,
		})),
		stages: STAGES.map(({ stage, label }) => ({
			stage,
			label,
			items: (groupedArchive.get(stage) ?? []).map((project) => ({
				name: project.name,
				skills: getSkills(project.language),
				node: <ProjectJourneyItem project={project} />,
			})),
		})),
	};

	const counts = countSkills([
		...browser.featured.map(({ skills }) => skills),
		...browser.stages.flatMap(({ items }) => items.map(({ skills }) => skills)),
	]);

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
