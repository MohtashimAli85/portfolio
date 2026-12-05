"use client";
import {
	type RemixiconComponentType,
	RiGamepadFill,
	RiTerminalBoxFill,
	RiUser4Fill,
} from "@remixicon/react";
import type { Route } from "next";
import { SidebarItem } from "./sidebar-item";

const sidebarItems: {
	name: string;
	href: Route;
	icon: RemixiconComponentType;
}[] = [
	{
		name: "Professional Experience",
		href: "/profile/professional/spark-ai" as Route,
		icon: RiTerminalBoxFill,
	},
	{
		name: "Personal Info",
		href: "/profile/personal/overview" as Route,
		icon: RiUser4Fill,
	},
	{
		name: "Hobbies",
		href: "/profile/hobbies/overview" as Route,
		icon: RiGamepadFill,
	},
];
export const Sidebar = () => {
	return (
		<aside className="relative hidden w-17 shrink-0 border-r border-theme-stroke py-3 md:block md:overflow-y-auto">
			<ul className="flex flex-col items-center gap-6 ">
				{sidebarItems.map((item) => (
					<SidebarItem key={item.href} {...item} />
				))}
			</ul>
		</aside>
	);
};
