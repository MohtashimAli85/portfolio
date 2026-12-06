"use client";
import { useSearchParams } from "next/navigation";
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
import { formatEarlierProjectsLabel, formatStageTitle } from "../constants";
import { matchesSkills } from "../utils";

export type JourneyStage = {
	stage: string;
	label: string;
	items: { name: string; languages?: string[]; node: ReactNode }[];
};

export const JourneyTree = ({
	stages,
	skills,
}: {
	stages: JourneyStage[];
	skills?: string;
}) => {
	const visible = stages.map((stage, index) => ({
		...stage,
		index,
		items: stage.items.filter((item) => matchesSkills(item.languages, skills)),
	}));
	const total = visible.reduce((sum, stage) => sum + stage.items.length, 0);
	if (total === 0) return null;

	return (
		<Collapsible className="mt-10 border border-theme-stroke overflow-hidden ">
			<CollapsibleTrigger className="w-full">
				{formatEarlierProjectsLabel(total)}
			</CollapsibleTrigger>
			<CollapsibleContent className="p-6 pt-4 border-b border-theme-stroke">
				<Timeline className="space-y-8">
					{visible.map(({ stage, label, index, items }) => {
						if (items.length === 0) return null;

						return (
							<TimelineItem key={stage}>
								<CollapsibleSub>
									<CollapsibleSubTrigger className="">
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

export const JourneyFilter = ({ stages }: { stages: JourneyStage[] }) => {
	const skills = useSearchParams().get("skills") ?? undefined;
	return <JourneyTree stages={stages} skills={skills} />;
};
