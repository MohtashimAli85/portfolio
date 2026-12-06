import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FOCUS_RING } from "@/app/projects/constants";
import { projectDetails } from "@/app/projects/details";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/tailwind.util";

const FEATURED_SLUG = "promptprivacy";
const DESKTOP_SLUG = "personal-finance";
const CONTRIBUTIONS_LABEL = "contributions in 2026";
const MOBILE_SHOT = {
	src: "/projects/personal-finance/mobile-dashboard.webp",
	width: 585,
	height: 1266,
};

const CHIP =
	"absolute whitespace-nowrap rounded-md border border-theme-stroke bg-theme-background/95 px-[1.6cqw] py-[0.7cqw] text-[length:clamp(10px,2.4cqw,13px)] text-theme-foreground motion-safe:animate-overlay-fade";
const TAG =
	"absolute whitespace-nowrap text-[length:clamp(10px,2.2cqw,12px)] text-theme-foreground motion-safe:animate-overlay-fade";
const DEVICE_SHADOW =
	"shadow-[0_2.4cqw_5cqw_-1.2cqw_rgb(2_6_24/0.85)] motion-safe:transition-[box-shadow,translate] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:shadow-[0_3.4cqw_6.5cqw_-1cqw_rgb(2_6_24/0.95)] motion-safe:group-has-[:focus-visible]:-translate-y-1 motion-safe:group-has-[:focus-visible]:shadow-[0_3.4cqw_6.5cqw_-1cqw_rgb(2_6_24/0.95)]";

interface DeviceProps {
	className: string;
	depth: string;
	delay: number;
	children: ReactNode;
}

function Device({ className, depth, delay, children }: DeviceProps) {
	return (
		<div
			className={cn("group absolute", className)}
			style={{ transform: `translateZ(${depth})` }}
		>
			<div
				className="motion-safe:animate-device-rise"
				style={{ animationDelay: `${delay}ms` }}
			>
				{children}
			</div>
		</div>
	);
}

function TrafficLights() {
	return (
		<span
			aria-hidden="true"
			className="flex shrink-0 items-center gap-[0.8cqw]"
		>
			<span className="size-[1.2cqw] rounded-full bg-red-400/80" />
			<span className="size-[1.2cqw] rounded-full bg-yellow-400/80" />
			<span className="size-[1.2cqw] rounded-full bg-green-400/80" />
		</span>
	);
}

export default function FeaturedWork({ className }: { className?: string }) {
	const detail = projectDetails.find(({ slug }) => slug === FEATURED_SLUG);
	const web = detail?.images?.[0];
	const desktopDetail = projectDetails.find(
		({ slug }) => slug === DESKTOP_SLUG,
	);
	const desktop = desktopDetail?.images?.[0];
	const contributions = detail?.stats?.find(
		({ label }) => label === CONTRIBUTIONS_LABEL,
	);
	if (!detail || !web || !desktopDetail || !desktop || !contributions) {
		return null;
	}

	const caseStudyHref = `/projects/${detail.slug}` as const;
	const desktopHref = `/projects/${desktopDetail.slug}` as const;

	return (
		<div
			className={cn("w-full space-y-4 xl:space-y-3 2xl:space-y-4", className)}
		>
			<div className="relative aspect-4/3 w-full overflow-hidden [container-type:inline-size]">
				<div
					aria-hidden="true"
					className="absolute top-0 right-0 size-[80%] rounded-full bg-[radial-gradient(closest-side,var(--color-primary-background),transparent)] opacity-30"
				/>
				<div
					aria-hidden="true"
					className="absolute bottom-0 left-0 size-[85%] rounded-full bg-[radial-gradient(closest-side,var(--color-primitive-indigo-500),transparent)] opacity-30"
				/>
				<div className="absolute inset-x-[4%] inset-y-[3%] [perspective:170cqw]">
					<div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(4deg)_rotateY(-8deg)_rotateZ(1deg)] md:[transform:rotateX(8deg)_rotateY(-16deg)_rotateZ(2deg)]">
						<Device
							className="top-[6%] right-[1%] w-[84%]"
							depth="0cqw"
							delay={0}
						>
							<Link
								href={caseStudyHref}
								aria-label="PromptPrivacy case study"
								className={cn(
									"block overflow-hidden rounded-[1.4cqw] border border-theme-stroke bg-theme-backdrop",
									DEVICE_SHADOW,
									FOCUS_RING,
								)}
							>
								<div className="flex h-[4.4cqw] items-center gap-[2cqw] border-b border-theme-stroke bg-theme-background px-[1.8cqw]">
									<TrafficLights />
									<span
										aria-hidden="true"
										className="mx-auto w-[48%] truncate rounded-full bg-theme-backdrop px-[1.6cqw] py-[0.3cqw] text-center text-[length:clamp(6px,1.7cqw,10px)] text-theme-foreground"
									>
										console.promptprivacy.com
									</span>
									<span className="w-[4.4cqw] shrink-0" aria-hidden="true" />
								</div>
								<Image
									src={web.src}
									alt=""
									width={web.width}
									height={web.height}
									sizes="(min-width: 1536px) 484px, (min-width: 1280px) 404px, (min-width: 768px) 484px, 80vw"
									preload
									fetchPriority="high"
									className="block h-auto w-full"
								/>
							</Link>
						</Device>
						<Device
							className="top-[40%] right-[0%] w-[56%]"
							depth="7cqw"
							delay={120}
						>
							<Link
								href={desktopHref}
								aria-label="Personal Finance case study"
								className={cn(
									"block overflow-hidden rounded-[1.2cqw] border border-theme-stroke bg-theme-backdrop",
									DEVICE_SHADOW,
									FOCUS_RING,
								)}
							>
								<div className="relative flex h-[3.4cqw] items-center border-b border-theme-stroke bg-theme-background px-[1.6cqw]">
									<TrafficLights />
									<span
										aria-hidden="true"
										className="absolute inset-x-0 text-center text-[length:clamp(6px,1.7cqw,10px)] text-theme-foreground"
									>
										Personal Finance
									</span>
								</div>
								<Image
									src={desktop.src}
									alt=""
									width={desktop.width}
									height={desktop.height}
									sizes="(min-width: 1536px) 322px, (min-width: 1280px) 269px, (min-width: 768px) 322px, 54vw"
									className="block h-auto w-full"
								/>
							</Link>
						</Device>
						<Device
							className="bottom-[2%] left-[3%] w-[23%]"
							depth="14cqw"
							delay={240}
						>
							<Link
								href={desktopHref}
								tabIndex={-1}
								aria-hidden="true"
								className={cn(
									"block overflow-hidden rounded-[2cqw] border border-theme-stroke bg-theme-backdrop p-[0.6cqw]",
									DEVICE_SHADOW,
								)}
							>
								<Image
									src={MOBILE_SHOT.src}
									alt=""
									width={MOBILE_SHOT.width}
									height={MOBILE_SHOT.height}
									sizes="(min-width: 1536px) 132px, (min-width: 1280px) 110px, (min-width: 768px) 132px, 22vw"
									className="block h-auto w-full rounded-[1.4cqw]"
								/>
							</Link>
						</Device>
					</div>
				</div>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0"
				>
					<span
						className={cn(TAG, "top-[1%] right-[2%]")}
						style={{ animationDelay: "560ms" }}
					>
						web · next.js
					</span>
					<span
						className={cn(TAG, "right-[4%] bottom-[1%]")}
						style={{ animationDelay: "620ms" }}
					>
						desktop · tauri
					</span>
					<span
						className={cn(TAG, "bottom-[0%] left-[3%]")}
						style={{ animationDelay: "680ms" }}
					>
						android · tauri
					</span>
					<span
						className={cn(CHIP, "top-[0%] left-[1%]")}
						style={{ animationDelay: "740ms" }}
					>
						{"//"}{" "}
						<strong className="font-bold text-primary-background">
							{contributions.value}
						</strong>{" "}
						{contributions.label}
					</span>
					<span
						className={cn(CHIP, "top-[23%] left-[1%]")}
						style={{ animationDelay: "800ms" }}
					>
						{"//"} leads a team of{" "}
						<strong className="font-bold text-primary-background">8</strong>
					</span>
				</div>
			</div>
			<p className="text-balance text-theme-heading-foreground text-xs sm:text-sm xl:text-xs 2xl:text-sm">
				<span className="text-theme-foreground">
					{"//"} currently leading the frontend of
				</span>{" "}
				<strong className="font-semibold text-theme-link-foreground">
					PromptPrivacy
				</strong>{" "}
				<span className="text-theme-foreground">
					&mdash; an enterprise AI &amp; data-governance platform
				</span>
			</p>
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
	);
}
