"use client";
import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/tailwind.util";
import { COPY, FOCUS_RING } from "../constants";
import { getCardSpan, matchesSkills, parseSkills } from "../utils";
import { type IconKey, SKILLS } from "./sidebar";

export type FeaturedEntry = {
	slug: string;
	skills: IconKey[];
	node: ReactNode;
};

export type ProjectsBrowserData = {
	total: number;
	featured: FeaturedEntry[];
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

export const ProjectsBrowser = ({
	selected,
	total,
	featured,
}: ProjectsBrowserData & { selected: IconKey[] }) => {
	const visibleFeatured = featured.filter((entry) =>
		matchesSkills(entry.skills, selected),
	);
	const visibleCount = visibleFeatured.length;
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
					<h2 className="mb-6 font-mono text-sm text-muted-foreground">
						{COPY.featuredProjects}
					</h2>
					<div className="@container">
						<div className="grid grid-cols-1 gap-6 @2xl:grid-cols-6 @5xl:gap-5">
							{visibleFeatured.map((entry, index) => (
								<div
									key={entry.slug}
									className={cn("min-w-0", getCardSpan(index, visibleCount))}
								>
									{entry.node}
								</div>
							))}
						</div>
					</div>
				</div>
			)}
			<a
				href="https://github.com/MohtashimAli85?tab=repositories"
				target="_blank"
				rel="noopener noreferrer"
				className={cn(
					"mt-10 block w-fit font-mono text-sm text-indigo-400 underline underline-offset-4 hover:text-indigo-300",
					FOCUS_RING,
				)}
			>
				{COPY.earlyWork}
			</a>
		</>
	);
};

export const ProjectsFilter = (data: ProjectsBrowserData) => {
	const selected = parseSkills(useSearchParams().getAll("skills"));
	return <ProjectsBrowser selected={selected} {...data} />;
};
