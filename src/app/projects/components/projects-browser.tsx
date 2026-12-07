"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Fragment, type ReactNode } from "react";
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
	FOCUS_RING,
	formatEarlierProjectsLabel,
	formatStageTitle,
} from "../constants";
import type { ProjectStage } from "../types";
import { getCardSpan, matchesSkills, parseSkills } from "../utils";
import { type IconKey, SKILLS } from "./sidebar";

export type FeaturedEntry = {
	slug: string;
	skills: IconKey[];
	node: ReactNode;
};

export type ArchiveStage = {
	stage: ProjectStage;
	label: string;
	items: { name: string; skills: IconKey[]; node: ReactNode }[];
};

export type ProjectsBrowserData = {
	total: number;
	featured: FeaturedEntry[];
	stages: ArchiveStage[];
};

const ClearFilters = () => {
	const router = useRouter();
	return (
		<button
			type="button"
			onClick={() => router.push("/projects", { scroll: false })}
			className={cn(
				"font-mono text-sm text-indigo-400 underline underline-offset-4 hover:text-indigo-300",
				FOCUS_RING,
			)}
		>
			{COPY.clearFilters}
		</button>
	);
};

const ArchiveTree = ({
	stages,
	total,
	open,
}: {
	stages: ArchiveStage[];
	total: number;
	open: boolean;
}) => {
	if (total === 0) return null;

	return (
		<Collapsible
			defaultOpen={open}
			className="mt-10 border border-theme-stroke overflow-hidden"
		>
			<CollapsibleTrigger className="w-full">
				{formatEarlierProjectsLabel(total)}
			</CollapsibleTrigger>
			<CollapsibleContent className="p-6 pt-4 border-b border-theme-stroke">
				<Timeline className="space-y-8">
					{stages.map(({ stage, label, items }, index) => {
						if (items.length === 0) return null;

						return (
							<TimelineItem key={stage}>
								<CollapsibleSub defaultOpen={open}>
									<CollapsibleSubTrigger>
										{formatStageTitle(index + 1, label, items.length)}
									</CollapsibleSubTrigger>
									<CollapsibleSubContent>
										{items.map((item) => (
											<Fragment key={item.name}>{item.node}</Fragment>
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

export const ProjectsBrowser = ({
	selected,
	total,
	featured,
	stages,
}: ProjectsBrowserData & { selected: IconKey[] }) => {
	const visibleFeatured = featured.filter((entry) =>
		matchesSkills(entry.skills, selected),
	);
	const visibleStages = stages.map((stage) => ({
		...stage,
		items: stage.items.filter((item) => matchesSkills(item.skills, selected)),
	}));
	const archiveCount = visibleStages.reduce(
		(sum, stage) => sum + stage.items.length,
		0,
	);
	const visibleCount = visibleFeatured.length + archiveCount;
	const isFiltered = selected.length > 0;
	const selectedLabels = SKILLS.filter(({ value }) =>
		selected.includes(value),
	).map(({ label }) => label.toLowerCase());

	return (
		<>
			<div className="mb-6 flex min-h-6 flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm text-theme-foreground">
				<p aria-live="polite">
					{isFiltered
						? `// ${visibleCount} of ${total} projects · ${selectedLabels.join(", ")}`
						: `// ${total} projects`}
				</p>
				{isFiltered && <ClearFilters />}
			</div>
			{visibleCount === 0 ? (
				<div className="flex flex-col items-start gap-3 font-mono text-sm text-theme-foreground">
					<p>{COPY.noMatches}</p>
					<ClearFilters />
				</div>
			) : (
				<div key={selected.join(",")} className="motion-safe:animate-fade-in">
					{visibleFeatured.length > 0 && (
						<>
							<h2 className="mb-6 font-mono text-sm text-muted-foreground">
								{COPY.featuredProjects}
							</h2>
							<div className="@container">
								<div className="grid grid-cols-1 gap-6 @2xl:grid-cols-6 @5xl:gap-5">
									{visibleFeatured.map((entry, index) => (
										<div
											key={entry.slug}
											className={cn(
												"min-w-0",
												getCardSpan(index, visibleFeatured.length),
											)}
										>
											{entry.node}
										</div>
									))}
								</div>
							</div>
						</>
					)}
					<ArchiveTree
						stages={visibleStages}
						total={archiveCount}
						open={isFiltered}
					/>
				</div>
			)}
		</>
	);
};

export const ProjectsFilter = (data: ProjectsBrowserData) => {
	const selected = parseSkills(useSearchParams().getAll("skills"));
	return <ProjectsBrowser selected={selected} {...data} />;
};
