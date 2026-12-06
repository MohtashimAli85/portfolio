"use client";

import {
	type CSSProperties,
	type PointerEvent,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { cn } from "@/lib/tailwind.util";
import { ImpactCard, LAYERS, type LayerName } from "./impact-card";
import styles from "./layer-stage.module.css";
import {
	formatPx,
	formatText,
	type Metrics,
	measureCard,
	PLACEHOLDER,
	sameMetrics,
} from "./measure";

type Mode = "auto" | "open" | "closed";

const TAG_TONE: Record<LayerName, string> = {
	grid: "text-primitive-indigo-400",
	spacing: "text-primitive-teal-400",
	type: "text-primitive-indigo-300",
	a11y: "text-primitive-teal-300",
	render: "text-primary-background",
};

const TILT_RANGE = 12;

function labelValue(name: LayerName, metrics: Metrics | null) {
	if (name === "render") return "";
	if (!metrics) return PLACEHOLDER;
	switch (name) {
		case "a11y":
			return metrics.numberContrast
				? `${metrics.numberContrast.ratio.toFixed(1)}:1`
				: PLACEHOLDER;
		case "type":
			return formatText(metrics.number);
		case "spacing":
			return formatPx(metrics.padding);
		default:
			return `${formatPx(metrics.width)}×${formatPx(metrics.height)}`;
	}
}

export default function LayerStage() {
	const descriptionId = useId();
	const stageRef = useRef<HTMLDivElement>(null);
	const parallaxRef = useRef<HTMLDivElement>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const touched = useRef(false);
	const canParallax = useRef(false);
	const frame = useRef(0);
	const pointer = useRef({ x: 0.5, y: 0.5 });
	const lastPointerType = useRef("");
	const [mode, setMode] = useState<Mode>("auto");
	const [active, setActive] = useState<LayerName | null>(null);
	const [metrics, setMetrics] = useState<Metrics | null>(null);
	const [settled, setSettled] = useState(false);

	const open = mode === "open";
	const activeIndex = active ? LAYERS.indexOf(active) : -1;

	useEffect(() => {
		if (!open) {
			setSettled(false);
			return;
		}
		const timer = window.setTimeout(() => setSettled(true), 1200);
		return () => window.clearTimeout(timer);
	}, [open]);

	useEffect(() => {
		const card = cardRef.current;
		if (!card) return;
		const update = () => {
			const next = measureCard(card);
			setMetrics((prev) => (sameMetrics(prev, next) ? prev : next));
		};
		update();
		const observer = new ResizeObserver(update);
		observer.observe(card);
		document.fonts?.ready.then(update);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		canParallax.current =
			window.matchMedia("(pointer: fine)").matches && !reduced.matches;
		if (reduced.matches) {
			setMode("open");
			return;
		}
		let timer = 0;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				timer = window.setTimeout(() => {
					if (!touched.current) setMode("open");
				}, 400);
			},
			{ threshold: 0.4 },
		);
		observer.observe(stage);
		return () => {
			observer.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	useEffect(() => () => cancelAnimationFrame(frame.current), []);

	function applyTilt() {
		frame.current = 0;
		const target = parallaxRef.current;
		if (!target) return;
		const { x, y } = pointer.current;
		target.style.setProperty("--px", ((0.5 - x) * TILT_RANGE).toFixed(2));
		target.style.setProperty("--py", ((y - 0.5) * TILT_RANGE).toFixed(2));
	}

	function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
		if (!canParallax.current || event.pointerType !== "mouse") return;
		const stage = event.currentTarget;
		if (stage.dataset.open !== "true") return;
		if ((event.target as Element).closest("button, a")) return;
		const rect = stage.getBoundingClientRect();
		pointer.current = {
			x: (event.clientX - rect.left) / rect.width,
			y: (event.clientY - rect.top) / rect.height,
		};
		if (!frame.current) frame.current = requestAnimationFrame(applyTilt);
	}

	function handlePointerLeave() {
		cancelAnimationFrame(frame.current);
		frame.current = 0;
		pointer.current = { x: 0.5, y: 0.5 };
		applyTilt();
	}

	function toggle() {
		touched.current = true;
		setActive(null);
		setMode(open ? "closed" : "open");
	}

	return (
		<figure
			ref={stageRef}
			aria-label="Layers of the impact card"
			aria-describedby={descriptionId}
			data-open={open ? "true" : mode === "closed" ? "false" : "auto"}
			data-settled={settled}
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			className={cn(styles.stage, "absolute inset-0")}
		>
			<p id={descriptionId} className="sr-only">
				An interactive breakdown of the card below into the layers it is made
				of: grid, spacing, type and accessibility, plus the rendered card. Use
				the layer buttons to isolate one layer, or the inspect toggle to
				collapse and expand them.
			</p>
			<button
				type="button"
				aria-pressed={open}
				data-umami-event="hero-inspect"
				onClick={toggle}
				className="absolute top-1 right-1 z-20 flex min-h-8 cursor-pointer items-center rounded-md border border-theme-stroke bg-theme-backdrop/80 px-2.5 text-xs transition-colors hover:border-primitive-indigo-400 aria-pressed:border-primitive-indigo-400/60"
			>
				<span className="text-primitive-indigo-400">inspect</span>
				<span className="text-theme-foreground">(</span>
				<span className="text-primary-background">
					{open ? "true" : "false"}
				</span>
				<span className="text-theme-foreground">)</span>
			</button>
			<div className={styles.persp}>
				<div className={styles.tilt}>
					<div ref={parallaxRef} className={styles.par}>
						{LAYERS.map((name, index) => {
							const isRender = name === "render";
							const pressed = active === name;
							const value = labelValue(name, metrics);
							return (
								<div
									key={name}
									data-iso={
										activeIndex < 0
											? undefined
											: index === activeIndex
												? "self"
												: index > activeIndex
													? "front"
													: "behind"
									}
									className={cn(styles.layer, isRender && styles.front)}
									style={
										{
											"--d": LAYERS.length - 1 - index,
											"--i": index,
										} as CSSProperties
									}
								>
									<div
										className={styles.shell}
										{...(isRender
											? {}
											: {
													"aria-hidden": true,
													inert: true,
													style: { pointerEvents: "none" },
												})}
									>
										<ImpactCard
											layer={name}
											metrics={metrics}
											ref={isRender ? cardRef : undefined}
										/>
									</div>
									<button
										type="button"
										aria-pressed={pressed}
										data-umami-event="hero-layer"
										data-umami-event-layer={name}
										onPointerDown={(event) => {
											lastPointerType.current = event.pointerType;
										}}
										onKeyDown={() => {
											lastPointerType.current = "key";
										}}
										onPointerEnter={(event) => {
											if (event.pointerType === "mouse") setActive(name);
										}}
										onPointerLeave={(event) => {
											if (event.pointerType === "mouse") setActive(null);
										}}
										onFocus={(event) => {
											if (event.currentTarget.matches(":focus-visible")) {
												setActive(name);
											}
										}}
										onBlur={() => setActive(null)}
										onClick={() => {
											if (lastPointerType.current === "mouse") return;
											setActive((prev) => (prev === name ? null : name));
										}}
										className={cn(
											styles.tag,
											"group absolute -bottom-[1.1em] left-full ml-[1.6em] cursor-pointer whitespace-nowrap rounded-[0.3em] border border-current/40 bg-theme-backdrop px-[0.65em] py-[0.35em] text-[0.85em] leading-none before:absolute before:-inset-[0.7em] aria-pressed:bg-theme-background aria-pressed:border-current",
											TAG_TONE[name],
										)}
									>
										<span
											aria-hidden="true"
											className="absolute top-1/2 right-full h-px w-[1.6em] bg-current opacity-50"
										/>
										{name}
										{value && (
											<span className="hidden text-theme-foreground group-aria-pressed:block md:ml-[0.6em] md:inline md:group-aria-pressed:inline">
												{value}
											</span>
										)}
									</button>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</figure>
	);
}
