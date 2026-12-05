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
import { cn } from "@/lib/tailwind.util";
import {
	COPY,
	formatEarlierProjectsLabel,
	formatProjectName,
	formatStageTitle,
	STAGES,
} from "../constants";
import type { FeaturedProject, Project, ProjectStage } from "../types";
import { getStackIcons } from "../utils";
import { KindBadge, ProjectActions, StackChips } from "./project-actions";
import { type IconKey, iconsMap } from "./sidebar";

type ProjectLanguageIconsProps = {
	languages?: string[];
	size?: "default" | "sm";
};

const sizeClasses = {
	default: "size-8 rounded-lg text-lg",
	sm: "size-6 rounded-md text-sm",
} as const;

const toneClasses: Partial<Record<IconKey, string>> = {
	typescript: "text-sky-400",
	javascript: "text-yellow-300",
	react: "text-cyan-300",
	next: "text-slate-50",
	html: "text-orange-400",
	css: "text-blue-400",
};

const ProjectLanguageIcons = ({
	languages,
	size = "default",
}: ProjectLanguageIconsProps) => {
	const keys = [...new Set(languages?.map((l) => l.toLowerCase()))].filter(
		(key): key is IconKey => key in iconsMap,
	);

	return (
		<ul className="flex items-center gap-1.5">
			{keys.map((key) => (
				<li
					key={key}
					title={key}
					className={cn(
						"grid place-items-center bg-theme-backdrop ring-1 ring-theme-stroke",
						sizeClasses[size],
						toneClasses[key],
					)}
				>
					<span className="sr-only">{key}</span>
					{iconsMap[key]}
				</li>
			))}
		</ul>
	);
};

type ProjectCardProps = {
	project: FeaturedProject;
	className?: string;
};

const CARD_STACK_CHIPS = 3;
const CARD_HIGHLIGHTS = 2;

export const ProjectCard = ({ project, className }: ProjectCardProps) => {
	const { id, detail } = project;

	return (
		<article className={cn("flex min-w-0 flex-col gap-2", className)}>
			<div className="flex items-baseline gap-2 text-sm">
				<span className="font-medium text-indigo-400 text-nowrap">
					{COPY.project} {id}
				</span>
				<span className="font-mono text-theme-foreground truncate">
					{formatProjectName(detail.slug, true)}
				</span>
			</div>
			<Card className="group/project flex-1 bg-theme-background [--card-spacing:--spacing(5)] transition-[box-shadow,transform] duration-200 focus-within:ring-indigo-400/60 hover:ring-indigo-400/60 motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30">
				<CardContent className="flex flex-1 flex-col gap-4">
					<div className="flex items-center justify-between gap-3">
						<ProjectLanguageIcons languages={getStackIcons(detail.stack)} />
						<KindBadge kind={detail.kind} />
					</div>
					<div className="space-y-1.5">
						<h3 className="text-lg leading-snug font-medium wrap-break-word text-theme-heading-foreground">
							{detail.title}
						</h3>
						<p className="line-clamp-3 text-theme-foreground">
							{detail.tagline}
						</p>
					</div>
					<ul className="space-y-2 text-sm text-theme-foreground">
						{detail.highlights.slice(0, CARD_HIGHLIGHTS).map((highlight) => (
							<li key={highlight} className="flex gap-2">
								<span aria-hidden="true" className="text-indigo-400">
									›
								</span>
								<span className="line-clamp-2 min-w-0">{highlight}</span>
							</li>
						))}
					</ul>
					<div className="mt-auto pt-1">
						<StackChips items={detail.stack} limit={CARD_STACK_CHIPS} />
					</div>
				</CardContent>
				<CardFooter className="border-theme-stroke bg-transparent">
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
