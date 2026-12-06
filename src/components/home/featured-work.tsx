import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FOCUS_RING } from "@/app/projects/constants";
import { projectDetails } from "@/app/projects/details";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/tailwind.util";

const FEATURED_SLUG = "promptprivacy";
const DESKTOP_SLUG = "personal-finance";
const BROWSER_SHOT = {
	src: "/projects/promptprivacy/hero-ctem.webp",
	width: 920,
	height: 575,
};
const DESKTOP_SHOT = {
	src: "/projects/personal-finance/hero-desktop.webp",
	width: 640,
	height: 400,
};
const MOBILE_SHOT = {
	src: "/projects/personal-finance/hero-mobile.webp",
	width: 280,
	height: 606,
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
	if (!detail || !web || !desktopDetail || !desktop) {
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
									src={BROWSER_SHOT.src}
									alt=""
									width={BROWSER_SHOT.width}
									height={BROWSER_SHOT.height}
									unoptimized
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
									src={DESKTOP_SHOT.src}
									alt=""
									width={DESKTOP_SHOT.width}
									height={DESKTOP_SHOT.height}
									unoptimized
									loading="eager"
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
									unoptimized
									loading="eager"
									className="block h-auto w-full rounded-[1.4cqw]"
								/>
							</Link>
						</Device>
					</div>
				</div>
				<div className="pointer-events-none absolute inset-0">
					<span
						aria-hidden="true"
						className={cn(TAG, "top-[1%] right-[2%] hidden min-[480px]:block")}
						style={{ animationDelay: "560ms" }}
					>
						web · next.js
					</span>
					<span
						aria-hidden="true"
						className={cn(TAG, "right-[4%] bottom-[1%]")}
						style={{ animationDelay: "620ms" }}
					>
						desktop · tauri
					</span>
					<span
						aria-hidden="true"
						className={cn(TAG, "bottom-[0%] left-[3%]")}
						style={{ animationDelay: "680ms" }}
					>
						android · tauri
					</span>
					<span
						className={cn(CHIP, "top-[0%] left-[1%]")}
						style={{ animationDelay: "740ms" }}
					>
						{"//"} cut a client&apos;s hosting bill by{" "}
						<strong className="font-bold text-primary-background">90%</strong>
					</span>
					<span
						className={cn(CHIP, "top-[23%] left-[1%]")}
						style={{ animationDelay: "800ms" }}
					>
						{"//"} led bundle cuts of up to{" "}
						<strong className="font-bold text-primary-background">32%</strong>
					</span>
				</div>
			</div>
			<p className="text-theme-heading-foreground text-xs sm:text-sm xl:text-xs 2xl:text-sm">
				<span className="block text-theme-foreground">
					{"//"} currently leading the frontend of{" "}
					<strong className="font-semibold text-theme-link-foreground">
						PromptPrivacy
					</strong>
					,
				</span>
				<span className="block text-theme-foreground">
					{"//"} an enterprise AI &amp; data-governance platform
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
