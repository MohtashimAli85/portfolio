import type { Metadata } from "next";
import { TabProvider } from "@/components/ui/tabs";
import repos from "@/data/github-repos.json";
import { pageMetadata } from "@/lib/seo";
import ProjectJourney, { ProjectCard } from "./components/project-journey";
import { Sidebar } from "./components/sidebar";
import { COPY } from "./constants";
import { projectDetails } from "./details";
import type { Project } from "./types";
import {
	filterBySkills,
	getCardSpan,
	groupByStage,
	splitFeatured,
} from "./utils";

export const metadata: Metadata = pageMetadata({
	title: "Projects",
	description:
		"Projects by Mohtashim Ali: the PromptPrivacy user portal, Solar Hub, Personal Finance and other Next.js, React and Tauri work.",
	path: "/projects",
});

interface ProjectsProps {
	searchParams: Promise<{
		skills?: string;
	}>;
}

const Projects = async ({ searchParams }: ProjectsProps) => {
	const { skills } = await searchParams;
	const items: Project[] = Array.isArray(repos)
		? repos.map((repo, index) => ({ ...repo, id: index + 1 }))
		: [];

	const { featured, archive } = splitFeatured(items, projectDetails);
	const filteredArchive = filterBySkills(archive, skills);
	const groupedArchive = groupByStage(filteredArchive);

	return (
		<TabProvider>
			<div className="min-w-0 md:flex md:h-full md:min-h-0 md:overflow-hidden">
				<Sidebar />
				<div className="relative min-w-0 flex-1 p-6 md:overflow-y-auto">
					<h2 className="mb-6 font-mono text-sm text-muted-foreground">
						{COPY.featuredProjects}
					</h2>
					<div className="@container">
						<div className="grid grid-cols-1 gap-6 @2xl:grid-cols-6 @5xl:gap-5">
							{featured.map((project, index) => (
								<ProjectCard
									key={project.detail.slug}
									project={project}
									className={getCardSpan(index, featured.length)}
								/>
							))}
						</div>
					</div>
					<ProjectJourney projects={filteredArchive} grouped={groupedArchive} />
				</div>
			</div>
		</TabProvider>
	);
};

export default Projects;
