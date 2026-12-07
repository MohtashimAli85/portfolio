import Link from "next/link";
import type { ReactNode, Ref } from "react";
import { FOCUS_RING } from "@/app/projects/constants";
import { cn } from "@/lib/tailwind.util";
import styles from "./layer-stage.module.css";
import { formatContrast, formatPx, formatText, type Metrics } from "./measure";

export const LAYERS = ["grid", "spacing", "type", "a11y", "render"] as const;
export type LayerName = (typeof LAYERS)[number];

const STACK = [
	{ name: "Next.js", color: "text-primitive-indigo-300" },
	{ name: "React", color: "text-primitive-teal-300" },
	{ name: "TypeScript", color: "text-primitive-indigo-300" },
	{ name: "Tailwind", color: "text-primitive-teal-300" },
] as const;

const SHELL: Record<LayerName, string> = {
	render:
		"border-theme-stroke bg-theme-background shadow-[0_1.4em_2.6em_-1em_rgb(2_6_24/0.9)]",
	grid: "border-dashed border-primitive-indigo-400/70 bg-primitive-indigo-950/60",
	spacing: "border-primitive-teal-400/45 bg-theme-backdrop/75",
	type: "border-primitive-indigo-300/40 bg-theme-backdrop/75",
	a11y: "border-primitive-teal-300/40 bg-theme-backdrop/75",
};

const INK: Record<LayerName, string> = {
	render: "",
	grid: "text-transparent",
	spacing: "text-transparent",
	type: "text-primitive-indigo-200/60",
	a11y: "text-transparent",
};

const PIN_TONE: Record<LayerName, string> = {
	render: "",
	grid: "text-primitive-indigo-300",
	spacing: "text-primitive-teal-300",
	type: "text-primitive-indigo-200",
	a11y: "text-primitive-teal-300",
};

interface DetailProps {
	tone: string;
	className?: string;
	children: ReactNode;
}

function Detail({ tone, className, children }: DetailProps) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				styles.detail,
				"absolute z-10 whitespace-nowrap rounded-[0.3em] border border-current/40 bg-theme-backdrop px-[0.5em] py-[0.25em] text-[0.8em] leading-none",
				tone,
				className,
			)}
		>
			{children}
		</span>
	);
}

interface TileProps {
	layer: LayerName;
	prefix?: string;
	value: string;
	label: string;
	source: string;
	stroke: string;
	guided?: boolean;
	top?: ReactNode;
	bottom?: ReactNode;
}

function Tile({
	layer,
	prefix,
	value,
	label,
	source,
	stroke,
	guided,
	top,
	bottom,
}: TileProps) {
	const isRender = layer === "render";
	return (
		<div
			data-m="tile"
			className={cn(
				"relative rounded-[0.6em] border p-[0.9em]",
				stroke,
				isRender && "bg-theme-backdrop",
			)}
		>
			{top && (
				<Detail tone={PIN_TONE[layer]} className="-top-[0.75em] right-[0.6em]">
					{top}
				</Detail>
			)}
			<div className="relative flex items-baseline gap-[0.3em] whitespace-nowrap">
				{prefix && (
					<span
						className={cn("text-[0.8em]", isRender && "text-theme-foreground")}
					>
						{prefix}
					</span>
				)}
				<span
					data-m="number"
					data-g={guided ? "number" : undefined}
					className={cn(
						"font-semibold text-[2.2em] leading-[1.1] md:text-[2.6em]",
						isRender && "text-primary-background",
						layer === "a11y" && "text-primary-background/70",
					)}
				>
					{value}
				</span>
				<svg
					viewBox="0 0 12 12"
					className={cn(
						"size-[0.85em] shrink-0 self-center",
						isRender ? "text-primitive-teal-400" : "text-transparent",
					)}
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					role={isRender ? "img" : undefined}
					aria-label={isRender ? "down" : undefined}
					aria-hidden={isRender ? undefined : true}
				>
					<path d="M6 1.5v9M2.5 7 6 10.5 9.5 7" />
				</svg>
			</div>
			<p
				data-m="line"
				className={cn(
					"relative mt-[0.4em] text-[0.85em] leading-[1.4]",
					isRender && "text-theme-foreground",
					layer === "a11y" && "text-theme-foreground/70",
				)}
			>
				<span data-g={guided ? "label" : undefined} className="block w-fit">
					{label}
				</span>
			</p>
			<p
				className={cn(
					"relative mt-[0.3em] font-mono text-[0.7em] leading-[1.4]",
					isRender && "text-theme-foreground",
					layer === "a11y" && "text-theme-foreground/70",
				)}
			>
				{source}
			</p>
			{bottom && (
				<Detail
					tone={PIN_TONE[layer]}
					className="-bottom-[0.75em] right-[0.6em]"
				>
					{bottom}
				</Detail>
			)}
		</div>
	);
}

interface ImpactCardProps {
	layer: LayerName;
	metrics: Metrics | null;
	ref?: Ref<HTMLDivElement>;
}

export function ImpactCard({ layer, metrics, ref }: ImpactCardProps) {
	const isRender = layer === "render";
	const stroke = isRender ? "border-theme-stroke" : "border-transparent";
	const spacing = layer === "spacing";
	const tone = PIN_TONE[layer];
	const text = (key: string) => formatText(metrics?.texts[key]);
	const isType = layer === "type";
	const isA11y = layer === "a11y";
	const tileTop = isType
		? text("number")
		: isA11y
			? formatContrast(metrics?.numberContrast)
			: null;
	const tileBottom = isType
		? text("label")
		: isA11y
			? formatContrast(metrics?.lineContrast)
			: null;
	const linkBase =
		"relative -ml-[0.5em] inline-flex min-h-[2.6em] items-center rounded-[0.3em] px-[0.5em]";
	const linkText = (
		<span data-g="link">
			all-projects<span aria-hidden="true">&nbsp;&rarr;</span>
		</span>
	);

	return (
		<div
			ref={ref}
			data-m="card"
			className={cn(
				"relative flex h-full flex-col rounded-[0.9em] border",
				SHELL[layer],
				INK[layer],
			)}
		>
			{layer === "grid" && (
				<div
					aria-hidden="true"
					className="absolute inset-0 grid grid-cols-2 gap-[0.75em] px-[1.25em]"
				>
					{[1, 2].map((n) => (
						<span
							key={n}
							className="relative border-x border-primitive-indigo-400/60 bg-primitive-indigo-400/15"
						>
							<Detail
								tone={tone}
								className="bottom-[0.6em] left-1/2 -translate-x-1/2"
							>
								col {formatPx(metrics?.column)}
							</Detail>
						</span>
					))}
				</div>
			)}
			{isType &&
				metrics?.guides.map((guide) => (
					<span
						key={`${guide.kind}-${guide.y}`}
						aria-hidden="true"
						className={cn(
							"absolute right-[1.25em] left-[1.25em] h-px",
							guide.kind === "cap"
								? "border-primitive-teal-300/25 border-t border-dashed"
								: "bg-primitive-teal-300/30",
						)}
						style={{ top: guide.y }}
					/>
				))}
			<div
				className={cn(
					"relative flex h-[2.6em] shrink-0 items-stretch rounded-t-[0.8em] border-b",
					stroke,
					isRender && "bg-theme-backdrop/70",
				)}
			>
				<div
					className={cn(
						"flex items-center gap-[0.6em] rounded-tl-[0.8em] border-r px-[1em]",
						stroke,
						isRender &&
							"bg-theme-background shadow-[inset_0_2px_0_var(--color-primary-background)]",
					)}
				>
					<span
						aria-hidden="true"
						className={cn(
							"size-[0.5em] rounded-full",
							isRender ? "bg-primitive-teal-400" : "bg-transparent",
						)}
					/>
					<span
						data-g="tab"
						className={cn(
							"text-[0.9em]",
							isRender && "text-theme-heading-foreground",
						)}
					>
						impact.tsx
					</span>
				</div>
				{layer === "grid" && (
					<Detail tone={tone} className="top-1/2 right-[1em] -translate-y-1/2">
						{formatPx(metrics?.width)}&times;{formatPx(metrics?.height)}
					</Detail>
				)}
				{isType && (
					<Detail tone={tone} className="top-1/2 right-[1em] -translate-y-1/2">
						{text("tab")}
					</Detail>
				)}
			</div>
			<div
				data-m="body"
				className="relative flex flex-1 flex-col gap-[1em] p-[1.25em]"
			>
				{spacing && (
					<>
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-x-0 top-0 h-[1.25em]",
								styles.hatchTeal,
							)}
						/>
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-x-0 bottom-0 flex h-[1.25em] items-center justify-center",
								styles.hatchTeal,
							)}
						>
							<Detail tone="text-primitive-teal-300">
								pad {formatPx(metrics?.padding)}
							</Detail>
						</span>
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-y-[1.25em] left-0 w-[1.25em]",
								styles.hatchTeal,
							)}
						/>
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-y-[1.25em] right-0 w-[1.25em]",
								styles.hatchTeal,
							)}
						/>
					</>
				)}
				<p className={cn("relative", isRender && "text-theme-foreground")}>
					<span data-g="comment" className="block w-fit text-[0.95em]">
						{"//"} outcomes
					</span>
					{spacing && (
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-x-0 top-full h-[1em]",
								styles.hatchOrange,
							)}
						/>
					)}
					{isType && (
						<Detail tone={tone} className="top-1/2 right-0 -translate-y-1/2">
							{text("comment")}
						</Detail>
					)}
				</p>
				<div data-m="tiles" className="relative grid grid-cols-2 gap-[0.75em]">
					<Tile
						layer={layer}
						value="90%"
						label="client's hosting bill"
						source="perf consulting · 2025"
						stroke={stroke}
						guided
						top={tileTop}
					/>
					<Tile
						layer={layer}
						prefix="up to"
						value="32%"
						label="page bundle, heaviest route"
						source="spark ai · 2026"
						stroke={stroke}
						bottom={tileBottom}
					/>
					{spacing && (
						<>
							<span
								aria-hidden="true"
								className={cn(
									"absolute inset-y-0 left-1/2 flex w-[0.75em] -translate-x-1/2 items-center justify-center",
									styles.hatchOrange,
								)}
							>
								<Detail tone="text-primary-background" className="static">
									col {formatPx(metrics?.columnGap)}
								</Detail>
							</span>
							<span
								aria-hidden="true"
								className={cn(
									"absolute inset-x-0 top-full h-[1em]",
									styles.hatchOrange,
								)}
							/>
						</>
					)}
				</div>
				<div className="relative flex flex-wrap gap-[0.4em]">
					{STACK.map(({ name, color }, index) => (
						<span
							key={name}
							data-g={index === 0 ? "chip" : undefined}
							className={cn(
								"rounded-[0.35em] border px-[0.55em] py-[0.2em] text-[0.75em] leading-[1.4]",
								stroke,
								isRender && ["bg-theme-backdrop/60", color],
							)}
						>
							{name}
						</span>
					))}
					{spacing && (
						<span
							aria-hidden="true"
							className={cn(
								"absolute inset-x-0 top-full flex h-[1em] items-center justify-center",
								styles.hatchOrange,
							)}
						>
							<Detail tone="text-primary-background" className="static">
								row {formatPx(metrics?.rowGap)}
							</Detail>
						</span>
					)}
				</div>
				<div className={cn("relative flex items-center border-t", stroke)}>
					{isRender ? (
						<Link
							href="/projects"
							data-umami-event="hero-projects"
							className={cn(
								linkBase,
								"text-theme-link-foreground transition-colors hover:text-theme-link-hover-foreground",
								FOCUS_RING,
							)}
						>
							{linkText}
						</Link>
					) : (
						<span
							className={cn(
								linkBase,
								isA11y &&
									"text-theme-link-foreground/70 outline-2 outline-offset-2 outline-primitive-indigo-400",
							)}
						>
							{linkText}
							{isA11y && (
								<>
									<span
										aria-hidden="true"
										className="absolute -right-[0.9em] -bottom-[0.9em] flex size-[1.6em] items-center justify-center rounded-full bg-primitive-teal-300 font-bold text-[0.8em] text-theme-backdrop leading-none"
									>
										1
									</span>
									<Detail
										tone={tone}
										className="top-1/2 left-full ml-[1em] -translate-y-1/2"
									>
										tab order 1
									</Detail>
								</>
							)}
						</span>
					)}
					{isType && (
						<Detail tone={tone} className="top-1/2 right-0 -translate-y-1/2">
							{text("link")}
						</Detail>
					)}
				</div>
			</div>
		</div>
	);
}
