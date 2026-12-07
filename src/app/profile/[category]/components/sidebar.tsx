"use client";
import { RiArrowRightSFill } from "@remixicon/react";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import Folder, {
	type FolderItem,
} from "@/app/profile/[category]/components/folder";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
	type ProfileCategories,
	profileData,
	profileDataList,
} from "@/lib/portfolio";

interface Props {
	category: ProfileCategories;
}

export const Sidebar = ({ category: currentCategory }: Props) => {
	const folders = profileData[currentCategory];
	const pathname = usePathname();
	const currentSlug = pathname.split("/")[3];

	return (
		<>
			<div
				data-scroll-advance="ignore"
				className="relative hidden h-full w-63 shrink-0 overflow-y-auto border-r border-theme-stroke md:block"
			>
				<Collapsible defaultOpen>
					<CollapsibleTrigger>{currentCategory}-info</CollapsibleTrigger>
					<CollapsibleContent className="mt- space-y-1 ">
						{Object.values(folders).map((folder) => {
							const files: FolderItem[] = folder.items.map((it) => ({
								href: `/profile/${currentCategory}/${it.slug}` as Route,
								label: it.slug,
							}));

							return (
								<Folder
									key={folder.name}
									label={folder.name}
									color={folder.color}
									files={files}
									hrefs={files.map((f) => f.href)}
								/>
							);
						})}
					</CollapsibleContent>
				</Collapsible>
			</div>
			<div className="md:hidden">
				<h1 className="px-6 py-4 md:sr-only">_about-me</h1>
				<details
					key={pathname}
					className="group/mobile-tree border-y border-theme-stroke"
				>
					<summary className="flex cursor-pointer select-none list-none items-center gap-3 border-b border-theme-stroke bg-slate-700 px-6 py-3 text-slate-50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-background [&::-webkit-details-marker]:hidden group-open/mobile-tree:font-retina">
						<RiArrowRightSFill className="size-4 group-open/mobile-tree:rotate-90" />
						<span>
							{currentCategory}-info
							{currentSlug ? ` / ${currentSlug}` : ""}
						</span>
					</summary>
					{profileDataList.map(([category, folders]) => {
						return (
							<Collapsible
								key={category}
								defaultOpen={category === currentCategory}
							>
								<CollapsibleTrigger>{category}-info</CollapsibleTrigger>
								<CollapsibleContent className="mt- space-y-1 ">
									{Object.values(folders).map((folder) => {
										const files: FolderItem[] = folder.items.map((it) => ({
											href: `/profile/${category}/${it.slug}` as Route,
											label: it.slug,
										}));

										return (
											<Folder
												key={folder.name}
												label={folder.name}
												color={folder.color}
												files={files}
												hrefs={files.map((f) => f.href)}
											/>
										);
									})}
								</CollapsibleContent>
							</Collapsible>
						);
					})}
				</details>
			</div>
		</>
	);
};
