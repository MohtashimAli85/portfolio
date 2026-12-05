import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleSub,
	CollapsibleSubContent,
	CollapsibleSubTrigger,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Timeline, TimelineItem } from "@/components/ui/timeline";
import {
	COPY,
	formatEarlierProjectsLabel,
	formatProjectName,
	formatStageTitle,
	STAGES,
} from "../constants";
import type { FeaturedProject, Project, ProjectStage } from "../types";
import { KindBadge, ProjectActions, StackChips } from "./project-actions";
import { type IconKey, iconsMap } from "./sidebar";

type ProjectLanguageIconsProps = {
	languages?: string[];
	size?: "default" | "sm";
	reverse?: boolean;
};

const sizeClasses = {
	default: "bg-indigo-300 p-1 rounded-md",
	sm: "bg-indigo-300/80 p-0.5 rounded-sm [&>svg]:size-3.5",
} as const;

const ProjectLanguageIcons = ({
	languages,
	size = "default",
	reverse = false,
}: ProjectLanguageIconsProps) => {
	const items = reverse ? languages?.toReversed() : languages;

	return (
		<div className="flex items-center gap-2">
			{items?.map((language) => {
				const icon = iconsMap[language.toLowerCase() as IconKey];
				if (!icon) return null;
				return (
					<span
						key={language}
						className={`text-slate-900 ${sizeClasses[size]}`}
					>
						{icon}
					</span>
				);
			})}
		</div>
	);
};

type ProjectCardProps = {
	project: FeaturedProject;
};

const CARD_HIGHLIGHTS = 3;
const CARD_STACK_CHIPS = 6;

export const ProjectCard = ({ project }: ProjectCardProps) => {
	const { id, detail, repo } = project;

	return (
		<article className="flex min-w-0 flex-col gap-2">
			<div className="flex items-baseline gap-2 text-sm">
				<span className="font-medium text-indigo-400 text-nowrap">
					{COPY.project} {id}
				</span>
				<span className="font-mono text-theme-foreground truncate">
					{formatProjectName(detail.slug, true)}
				</span>
			</div>
			<Card className="h-full">
				<CardContent className="flex flex-1 flex-col gap-4">
					<div className="flex items-center justify-between gap-3">
						<ProjectLanguageIcons
							languages={repo?.language ?? detail.languages}
							reverse
						/>
						<KindBadge kind={detail.kind} />
					</div>
					<div className="space-y-1">
						<h3 className="text-base font-medium wrap-break-word text-theme-heading-foreground">
							{detail.title}
						</h3>
						<p className="text-theme-foreground">{detail.tagline}</p>
					</div>
					<ul className="space-y-1.5 text-sm text-theme-foreground">
						{detail.highlights.slice(0, CARD_HIGHLIGHTS).map((highlight) => (
							<li key={highlight} className="flex gap-2">
								<span aria-hidden="true" className="text-indigo-400">
									›
								</span>
								<span className="min-w-0">{highlight}</span>
							</li>
						))}
					</ul>
					<StackChips items={detail.stack} limit={CARD_STACK_CHIPS} />
				</CardContent>
				<CardFooter>
					<ProjectActions detail={detail} variant="card" />
				</CardFooter>
			</Card>
		</article>
	);
};

type ProjectJourneyItemProps = {
	project: Project;
};

const ProjectJourneyItem = ({ project }: ProjectJourneyItemProps) => {
	return (
		<div className="flex items-center justify-between gap-3 py-2 pl-2">
			<div className="flex min-w-0 items-center gap-3">
				<span className="font-mono text-sm text-muted-foreground truncate">
					{formatProjectName(project.name)}
				</span>
				<ProjectLanguageIcons languages={project.language} size="sm" />
			</div>
			<a
				href={project.url}
				target="_blank"
				rel="noreferrer"
				className="shrink-0 py-3 pl-3 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
			>
				{COPY.view}
				<span className="sr-only">
					{" "}
					{formatProjectName(project.name)} (opens in a new tab)
				</span>
			</a>
		</div>
	);
};

type ProjectJourneyProps = {
	projects: Project[];
	grouped: Map<ProjectStage, Project[]>;
};

const ProjectJourney = ({ projects, grouped }: ProjectJourneyProps) => {
	if (projects.length === 0) return null;

	return (
		<Collapsible className="mt-10 border border-theme-stroke overflow-hidden ">
			<CollapsibleTrigger className="w-full">
				{formatEarlierProjectsLabel(projects.length)}
			</CollapsibleTrigger>
			<CollapsibleContent className="p-6 pt-4 border-b border-theme-stroke">
				<Timeline className="space-y-8">
					{STAGES.map(({ stage, label }, index) => {
						const stageProjects = grouped.get(stage) ?? [];
						if (stageProjects.length === 0) return null;

						return (
							<TimelineItem key={stage}>
								<CollapsibleSub>
									<CollapsibleSubTrigger className="">
										{formatStageTitle(index + 1, label, stageProjects.length)}
									</CollapsibleSubTrigger>
									<CollapsibleSubContent>
										{stageProjects.map((project) => (
											<ProjectJourneyItem
												key={project.name}
												project={project}
											/>
										))}
									</CollapsibleSubContent>
								</CollapsibleSub>
							</TimelineItem>
						);
					})}
				</Timeline>
			</CollapsibleContent>
		</Collapsible>
	);
};

export default ProjectJourney;
