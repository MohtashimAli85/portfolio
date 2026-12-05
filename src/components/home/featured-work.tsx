import Image from "next/image";
import Link from "next/link";
import { KindBadge } from "@/app/projects/components/project-actions";
import { FOCUS_RING } from "@/app/projects/constants";
import { projectDetails } from "@/app/projects/details";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/tailwind.util";

const FEATURED_SLUG = "promptprivacy";
const STAT_LABELS = ["contributions in 2026", "commits", "years"];

export default function FeaturedWork({ className }: { className?: string }) {
	const detail = projectDetails.find(({ slug }) => slug === FEATURED_SLUG);
	const image = detail?.images?.[0];
	if (!detail || !image) return null;

	const stats = STAT_LABELS.flatMap((label) => {
		const stat = detail.stats?.find((item) => item.label === label);
		return stat ? [stat] : [];
	});
	const caseStudyHref = `/projects/${detail.slug}` as const;

	return (
		<div
			className={cn(
				"w-full overflow-hidden rounded-lg border border-theme-stroke bg-theme-background/70 backdrop-blur-sm transition-shadow duration-300 ease-out hover:shadow-[0px_5px_rgba(255,161,173,0.4),0px_10px_rgba(255,161,173,0.3),0px_15px_rgba(255,161,173,0.2),0px_20px_rgba(255,161,173,0.1),0px_25px_rgba(255,161,173,0.05)]",
				className,
			)}
		>
			<div className="flex items-center gap-1.5 border-b border-theme-stroke bg-theme-backdrop/40 px-3 py-2.5">
				<span
					aria-hidden="true"
					className="size-2.5 rounded-full bg-red-400/80"
				/>
				<span
					aria-hidden="true"
					className="size-2.5 rounded-full bg-yellow-400/80"
				/>
				<span
					aria-hidden="true"
					className="size-2.5 rounded-full bg-green-400/80"
				/>
				<span className="ml-2 text-xs text-theme-foreground">
					promptprivacy.tsx
				</span>
			</div>
			<div className="space-y-4 p-4 xl:space-y-3 xl:p-5 2xl:space-y-4">
				<div className="group overflow-hidden rounded-md border border-theme-stroke bg-theme-backdrop">
					<Image
						src={image.src}
						alt={image.alt}
						width={image.width}
						height={image.height}
						sizes="(min-width: 1536px) 520px, (min-width: 1280px) 440px, (min-width: 768px) 560px, calc(100vw - 6rem)"
						preload
						fetchPriority="high"
						className="h-auto w-full xl:aspect-16/9 xl:object-cover xl:object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
					/>
				</div>
				<div className="space-y-1.5 text-sm xl:text-xs 2xl:text-sm">
					<div className="flex items-center justify-between gap-3">
						<p className="text-theme-foreground">
							{"//"} currently leading the frontend of
						</p>
						<KindBadge kind={detail.kind} />
					</div>
					<p className="text-theme-heading-foreground">
						<strong className="font-semibold text-theme-link-foreground">
							PromptPrivacy
						</strong>{" "}
						&mdash; an enterprise AI &amp; data-governance platform
					</p>
				</div>
				<dl className="hidden grid-cols-3 divide-x divide-theme-stroke rounded-md border border-theme-stroke xl:grid">
					{stats.map(({ value, label }) => (
						<div key={label} className="px-3 py-1.5 text-center 2xl:py-2">
							<dd className="font-semibold text-lg text-primary-background 2xl:text-xl">
								{value}
							</dd>
							<dt className="text-balance text-theme-foreground text-xs">
								{label}
							</dt>
						</div>
					))}
				</dl>
				<div className="flex flex-wrap items-center gap-2">
					<Button variant="primary" asChild>
						<Link href={caseStudyHref} className={cn("text-sm", FOCUS_RING)}>
							view-case-study
							<span aria-hidden="true">&nbsp;&rarr;</span>
							<span className="sr-only"> of PromptPrivacy</span>
						</Link>
					</Button>
					<Button variant="ghost" asChild className="hidden xl:inline-flex">
						<Link
							href="/projects"
							className={cn(
								"text-sm text-theme-foreground hover:text-theme-heading-foreground",
								FOCUS_RING,
							)}
						>
							all-projects
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
