import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LinkPending } from "@/components/ui/link-pending";
import { cn } from "@/lib/tailwind.util";
import { COPY, FOCUS_RING } from "../constants";
import type { ProjectDetail, ProjectKind } from "../types";

type ExternalAction = {
	key: string;
	label: string;
	href: string;
};

type ProjectActionsProps = {
	detail: ProjectDetail;
	variant: "card" | "page";
	className?: string;
};

function getExternalActions(
	detail: ProjectDetail,
	variant: ProjectActionsProps["variant"],
): ExternalAction[] {
	const { links } = detail;
	const actions: Array<ExternalAction | null> = [
		links.github
			? { key: "github", label: COPY.github, href: links.github }
			: null,
		links.live ? { key: "live", label: COPY.live, href: links.live } : null,
		links.console
			? { key: "console", label: COPY.console, href: links.console }
			: null,
		links.download
			? { key: "download", label: COPY.download, href: links.download }
			: null,
		variant === "page" && links.docs
			? { key: "docs", label: COPY.docs, href: links.docs }
			: null,
	];
	return actions.filter((action): action is ExternalAction => action !== null);
}

export const ProjectActions = ({
	detail,
	variant,
	className,
}: ProjectActionsProps) => {
	const actions = getExternalActions(detail, variant);

	return (
		<div className={cn("flex flex-wrap items-center gap-2", className)}>
			{variant === "card" && (
				<Button variant="primary" className="min-h-9" asChild>
					<Link
						href={`/projects/${detail.slug}`}
						className={cn("relative text-sm", FOCUS_RING)}
					>
						{COPY.details}
						<span className="sr-only"> of {detail.title}</span>
						<LinkPending className="-right-1 -top-1" />
					</Link>
				</Button>
			)}
			{actions.map((action) => (
				<Button
					key={action.key}
					variant="secondary"
					className={cn(variant === "card" && "min-h-9")}
					asChild
				>
					<a
						href={action.href}
						data-umami-event="project-link"
						data-umami-event-project={detail.slug}
						data-umami-event-type={action.key}
						target="_blank"
						rel="noreferrer"
						className={cn("text-sm", FOCUS_RING)}
					>
						{action.label}
						<span className="sr-only">
							{" "}
							for {detail.title} (opens in a new tab)
						</span>
					</a>
				</Button>
			))}
		</div>
	);
};

const kindStyles = {
	work: "border-orange-300/40 text-orange-300",
	personal: "border-teal-300/40 text-teal-300",
	client: "border-sky-300/40 text-sky-300",
} as const satisfies Record<ProjectKind, string>;

export const KindBadge = ({ kind }: { kind: ProjectKind }) => (
	<span
		className={cn(
			"shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs",
			kindStyles[kind],
		)}
	>
		{kind}
	</span>
);

export const StackChips = ({
	items,
	limit,
}: {
	items: string[];
	limit?: number;
}) => {
	const visible = limit ? items.slice(0, limit) : items;
	const hidden = items.length - visible.length;

	return (
		<ul className="flex flex-wrap gap-1.5">
			{visible.map((item) => (
				<li
					key={item}
					className="rounded border border-theme-stroke px-2 py-0.5 font-mono text-xs text-theme-foreground"
				>
					{item}
				</li>
			))}
			{hidden > 0 && (
				<li className="rounded border border-theme-stroke px-2 py-0.5 font-mono text-xs text-theme-foreground">
					+{hidden}
				</li>
			)}
		</ul>
	);
};
