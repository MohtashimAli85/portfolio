import type { RemixiconComponentType } from "@remixicon/react";
import type { Route } from "next";
import Link from "next/link";
import { LinkPending } from "@/components/ui/link-pending";
import { useTab } from "@/components/ui/tabs";
import useActivePath from "@/hooks/use-active-path";
import { getRouteSegments } from "@/lib/utils";

export const SidebarItem = ({
	name,
	href,
	icon: Icon,
}: {
	name: string;
	href: Route;
	icon: RemixiconComponentType;
}) => {
	const { includes } = useActivePath();
	const label = getRouteSegments(href)[2];
	const { addTab } = useTab();

	const isActive = includes(href.split("/")[2]);
	return (
		<li className="flex" key={href}>
			<Link
				className="relative size-10 grid place-content-center"
				key={href}
				href={href}
				title={name}
				aria-label={name}
				aria-current={isActive ? "page" : undefined}
				onClick={() => {
					addTab({
						label,
						value: href,
					});
				}}
			>
				<Icon
					aria-hidden="true"
					data-active={isActive}
					className={
						"transition-[color] size-5 data-[active=true]:text-theme-foreground text-slate-500 hover:text-theme-foreground"
					}
				/>
				<LinkPending className="right-1 top-1" />
			</Link>
		</li>
	);
};
