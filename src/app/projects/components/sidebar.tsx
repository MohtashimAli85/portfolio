import {
	RiCss3Fill,
	RiHtml5Fill,
	RiJavascriptFill,
	RiNextjsFill,
	RiReactjsFill,
} from "@remixicon/react";
import { Suspense } from "react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import SidebarItem, { SidebarItemFallback } from "./sidebar-item";
import { TypeScriptIcon } from "./typescript-icon";

export const iconsMap = {
	html: <RiHtml5Fill />,
	css: <RiCss3Fill />,
	javascript: <RiJavascriptFill />,
	typescript: <TypeScriptIcon />,
	react: <RiReactjsFill />,
	next: <RiNextjsFill />,
	// scss: <RiCss3Fill />,
};
export type IconKey = keyof typeof iconsMap;
export interface SkillItem {
	label: string;
	value: IconKey;
}
export const SKILLS: SkillItem[] = [
	{ label: "HTML", value: "html" },
	{ label: "CSS", value: "css" },
	{ label: "JavaScript", value: "javascript" },
	{ label: "TypeScript", value: "typescript" },
	{ label: "React", value: "react" },
	{ label: "Next.js", value: "next" },
];
export const Sidebar = ({ counts }: { counts: Record<IconKey, number> }) => {
	return (
		<>
			<h1 className="p-6 md:sr-only">_projects</h1>
			<div
				data-scroll-advance="ignore"
				className="relative shrink-0 border-r border-theme-stroke md:h-full md:w-80 md:overflow-y-auto"
			>
				<Collapsible defaultOpen>
					<CollapsibleTrigger>projects</CollapsibleTrigger>
					<CollapsibleContent className="flex flex-wrap gap-2 p-3 md:block md:space-y-1">
						{SKILLS.filter((skill) => counts[skill.value] > 0).map((skill) => (
							<Suspense
								key={skill.value}
								fallback={
									<SidebarItemFallback
										skill={skill}
										count={counts[skill.value]}
									/>
								}
							>
								<SidebarItem skill={skill} count={counts[skill.value]} />
							</Suspense>
						))}
					</CollapsibleContent>
				</Collapsible>
			</div>
		</>
	);
};
