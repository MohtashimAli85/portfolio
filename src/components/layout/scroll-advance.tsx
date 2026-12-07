"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import navbarRoutes from "./header/navbar/routes";

const EDGE = 2;
const WHEEL_THRESHOLD = 400;
const TOUCH_THRESHOLD = 120;
const MOMENTUM_GAP = 200;
const DRAIN_DELAY = 400;
const DRAIN_DURATION = 300;
const NAV_LOCK = 600;
const OPEN_UI =
	"dialog[open], [aria-controls='mobile-menu'][aria-expanded='true']";
const FIELDS = "input, textarea, select, [contenteditable]";
const IGNORE = '[data-scroll-advance="ignore"]';

const firstSegment = (path: string) => path.split("/").filter(Boolean)[0];

const mainOf = (target: EventTarget | null) =>
	target instanceof Element ? target.closest("main") : null;

const findScroller = (target: EventTarget | null, main: Element) => {
	let node = target instanceof Element ? target : null;
	while (node && node !== main) {
		const { overflowY } = getComputedStyle(node);
		if (
			(overflowY === "auto" || overflowY === "scroll") &&
			node.scrollHeight > node.clientHeight
		) {
			return node;
		}
		node = node.parentElement;
	}
	return main;
};

const atBottom = (el: Element) =>
	el.scrollTop + el.clientHeight >= el.scrollHeight - EDGE;
const atTop = (el: Element) => el.scrollTop <= EDGE;

const isBlocked = (target: EventTarget | null) =>
	!!document.querySelector(OPEN_UI) ||
	(target instanceof Element && !!target.closest(`${FIELDS}, ${IGNORE}`));

const ScrollAdvance = () => {
	const pathname = usePathname();
	const router = useRouter();
	const barRef = useRef<HTMLAnchorElement>(null);
	const gesture = useRef({
		progress: 0,
		lastWheel: 0,
		accumulating: false,
		dir: 0,
		lockUntil: 0,
		armed: false,
		startY: 0,
		raf: 0,
		drainTimer: undefined as ReturnType<typeof setTimeout> | undefined,
		hideTimer: undefined as ReturnType<typeof setTimeout> | undefined,
	});
	const [shown, setShown] = useState(false);
	const [direction, setDirection] = useState<"next" | "prev">("next");

	const current = firstSegment(pathname);
	const index = navbarRoutes.findIndex((route) =>
		route.href === "/"
			? pathname === "/"
			: firstSegment(route.href) === current,
	);
	const target = navbarRoutes[index + (direction === "next" ? 1 : -1)];

	useEffect(() => {
		if (index < 0) return;
		for (const route of [navbarRoutes[index - 1], navbarRoutes[index + 1]]) {
			if (route) router.prefetch(route.href);
		}

		const s = gesture.current;

		const paint = () => {
			cancelAnimationFrame(s.raf);
			s.raf = requestAnimationFrame(() => {
				barRef.current?.style.setProperty("--progress", String(s.progress));
			});
		};

		const reveal = (next: "next" | "prev") => {
			clearTimeout(s.hideTimer);
			setDirection(next);
			setShown(true);
		};

		const drain = () => {
			clearTimeout(s.drainTimer);
			s.progress = 0;
			s.accumulating = false;
			s.armed = false;
			s.dir = 0;
			paint();
			clearTimeout(s.hideTimer);
			s.hideTimer = setTimeout(() => setShown(false), DRAIN_DURATION);
		};

		const navigate = (href: (typeof navbarRoutes)[number]["href"]) => {
			clearTimeout(s.drainTimer);
			clearTimeout(s.hideTimer);
			s.progress = 0;
			s.accumulating = false;
			s.armed = false;
			s.dir = 0;
			s.lockUntil = performance.now() + NAV_LOCK;
			paint();
			setShown(false);
			router.push(href);
		};

		const onWheel = (e: WheelEvent) => {
			const now = performance.now();
			const main = mainOf(e.target);
			if (!main || e.ctrlKey || now < s.lockUntil || isBlocked(e.target)) {
				return;
			}
			const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
			const delta = e.deltaY * unit;
			if (!delta) return;
			const d = delta > 0 ? 1 : -1;
			const gap = now - s.lastWheel;
			s.lastWheel = now;
			const next = navbarRoutes[index + d];
			const scroller = findScroller(e.target, main);
			const atEdge = d > 0 ? atBottom(scroller) : atTop(scroller);
			if (!next || !atEdge) {
				s.accumulating = false;
				if (s.progress > 0) drain();
				return;
			}
			if (d !== s.dir) {
				s.progress = 0;
				s.accumulating = false;
				s.dir = d;
			}
			if (!s.accumulating) {
				if (gap < MOMENTUM_GAP) return;
				s.accumulating = true;
			}
			s.progress = Math.min(1, s.progress + Math.abs(delta) / WHEEL_THRESHOLD);
			reveal(d > 0 ? "next" : "prev");
			paint();
			if (s.progress >= 1) return navigate(next.href);
			clearTimeout(s.drainTimer);
			s.drainTimer = setTimeout(drain, DRAIN_DELAY);
		};

		const onTouchStart = (e: TouchEvent) => {
			s.armed = false;
			const main = mainOf(e.target);
			if (
				!main ||
				!navbarRoutes[index + 1] ||
				performance.now() < s.lockUntil ||
				isBlocked(e.target)
			) {
				return;
			}
			s.armed = atBottom(findScroller(e.target, main));
			s.startY = e.touches[0].clientY;
		};

		const onTouchMove = (e: TouchEvent) => {
			if (!s.armed) return;
			const p = Math.min(
				1,
				Math.max(0, s.startY - e.touches[0].clientY) / TOUCH_THRESHOLD,
			);
			if (p === 0 && s.progress === 0) return;
			if (p === 0) return drain();
			s.progress = p;
			reveal("next");
			paint();
		};

		const onTouchEnd = () => {
			if (!s.armed) return;
			const next = navbarRoutes[index + 1];
			if (s.progress >= 1 && next) return navigate(next.href);
			if (s.progress > 0) drain();
			s.armed = false;
		};

		const opts = { passive: true } as const;
		window.addEventListener("wheel", onWheel, opts);
		window.addEventListener("touchstart", onTouchStart, opts);
		window.addEventListener("touchmove", onTouchMove, opts);
		window.addEventListener("touchend", onTouchEnd, opts);
		window.addEventListener("touchcancel", onTouchEnd, opts);
		return () => {
			window.removeEventListener("wheel", onWheel);
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchmove", onTouchMove);
			window.removeEventListener("touchend", onTouchEnd);
			window.removeEventListener("touchcancel", onTouchEnd);
			cancelAnimationFrame(s.raf);
			clearTimeout(s.drainTimer);
			clearTimeout(s.hideTimer);
			s.progress = 0;
			s.accumulating = false;
			s.armed = false;
			s.dir = 0;
			setShown(false);
		};
	}, [index, router]);

	if (!target) return null;

	const isNext = direction === "next";
	const label = target.name.replace(/^_/, "").replace(/-/g, " ");

	return (
		<Link
			ref={barRef}
			href={target.href}
			aria-label={`Go to ${label}`}
			aria-hidden={!shown}
			tabIndex={shown ? 0 : -1}
			className={`fixed left-1/2 z-30 -translate-x-1/2 overflow-hidden whitespace-nowrap rounded-md border border-theme-stroke bg-theme-background px-4 py-2 font-mono text-sm text-theme-foreground transition-opacity duration-150 ${
				isNext
					? "bottom-[calc(3.125rem+0.375rem+0.75rem)] md:bottom-[calc(3.125rem+2rem+0.75rem)]"
					: "top-[calc(3.5rem+0.375rem+0.75rem)] md:top-[calc(3.5rem+2rem+0.75rem)]"
			} ${shown ? "opacity-100" : "pointer-events-none opacity-0"}`}
		>
			{`// keep scrolling ${isNext ? "→" : "←"} ${target.name}`}
			<span
				aria-hidden="true"
				style={{ transform: "scaleX(var(--progress, 0))" }}
				className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-background transition-transform duration-300 ease-out motion-reduce:transition-none"
			/>
		</Link>
	);
};

export default ScrollAdvance;
