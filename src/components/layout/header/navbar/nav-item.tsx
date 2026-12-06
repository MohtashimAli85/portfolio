import Link from "next/link";
import type React from "react";
import type { FC } from "react";
import { LinkPending } from "@/components/ui/link-pending";
import useActivePath from "@/hooks/use-active-path";
import { cn } from "@/lib/tailwind.util";
import type { NavbarRoute } from "./routes";

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
	route: NavbarRoute;
	isMobile?: boolean;
}
const NavItem: FC<Props> = ({
	route,
	isMobile = false,
	className = "",
	onClick,
	...rest
}) => {
	const { matches } = useActivePath();
	const isActive = matches(route.href.split("/")[1] || "/");
	return (
		<Link
			onClick={onClick}
			{...rest}
			href={route.href}
			aria-current={isActive ? "page" : undefined}
			className={cn(
				"relative px-7.5 py-3 h-full",
				isMobile
					? cn(
							"flex min-h-14 items-center px-5.5 text-lg",
							isActive
								? "text-primary-background before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-primary-background"
								: "text-theme-foreground hover:bg-theme-backdrop/50 active:bg-theme-backdrop/50",
							"transition-colors",
						)
					: cn(
							"grid md:place-content-center last:border-r last:border-r-theme-stroke",
							!isActive && "text-theme-foreground hover:bg-theme-backdrop/50",
							"transition-all",
						),
				className,
			)}
		>
			{route.name}
			<LinkPending
				className={
					isMobile ? "right-5 top-1/2 -translate-y-1/2" : "right-3 top-3"
				}
			/>
			{!isMobile && (
				<span
					aria-hidden="true"
					data-show={isActive}
					className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1 bg-primary-background data-[show='true']:block"
				/>
			)}
		</Link>
	);
};

export default NavItem;
