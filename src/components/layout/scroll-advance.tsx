"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import navbarRoutes from "./header/navbar/routes";

const EDGE = 2;
const WHEEL_THRESHOLD = 600;
const NEW_GESTURE_GAP = 300;
const DRAIN_DELAY = 400;
const DRAIN_DURATION = 300;
const SETTLE = 1500;
const IDLE = 4000;
const TOUCH_QUERY = "(hover: none), (pointer: coarse)";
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

const ScrollAdvanceBar = () => {
	const pathname = usePathname();
	const router = useRouter();
	const barRef = useRef<HTMLAnchorElement>(null);
	const gesture = useRef({
		progress: 0,
		lastWheel: 0,
		counting: false,
		dir: 0,
		lockUntil: 0,
		raf: 0,
		drainTimer: undefined as ReturnType<typeof setTimeout> | undefined,
		hideTimer: undefined as ReturnType<typeof setTimeout> | undefined,
		idleTimer: undefined as ReturnType<typeof setTimeout> | undefined,
	});
	const [shown, setShown] = useState(false);
	const [filling, setFilling] = useState(false);
	const [direction, setDirection] = useState<"next" | "prev">("next");
	const [touchDevice, setTouchDevice] = useState(false);

	const current = firstSegment(pathname);
	const index = navbarRoutes.findIndex((route) =>
		route.href === "/"
			? pathname === "/"
			: firstSegment(route.href) === current,
	);
	const target = navbarRoutes[index + (direction === "next" ? 1 : -1)];

	useEffect(() => {
		const mq = window.matchMedia(TOUCH_QUERY);
		const sync = () => setTouchDevice(mq.matches);
		sync();
		mq.addEventListener("change", sync);
		return () => mq.removeEventListener("change", sync);
	}, []);

	useEffect(() => {
		gesture.current.lockUntil = performance.now() + SETTLE;
	}, []);

	useEffect(() => {
		if (index < 0 || touchDevice) return;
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

		const reset = () => {
			clearTimeout(s.drainTimer);
			clearTimeout(s.idleTimer);
			s.progress = 0;
			s.counting = false;
			s.dir = 0;
			setFilling(false);
		};

		const disarm = () => {
			reset();
			paint();
			clearTimeout(s.hideTimer);
			s.hideTimer = setTimeout(() => setShown(false), DRAIN_DURATION);
		};

		const kick = () => {
			clearTimeout(s.idleTimer);
			s.idleTimer = setTimeout(disarm, IDLE);
		};

		const drain = () => {
			s.progress = 0;
			s.counting = false;
			setFilling(false);
			paint();
		};

		const navigate = (href: (typeof navbarRoutes)[number]["href"]) => {
			reset();
			clearTimeout(s.hideTimer);
			s.lockUntil = performance.now() + SETTLE;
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
				if (s.dir) disarm();
				return;
			}
			if (s.dir && s.dir !== d) {
				disarm();
				return;
			}
			if (!s.dir) {
				s.dir = d;
				reveal(d > 0 ? "next" : "prev");
				paint();
				kick();
				return;
			}
			kick();
			if (!s.counting) {
				if (gap < NEW_GESTURE_GAP) return;
				s.counting = true;
				setFilling(true);
			}
			s.progress = Math.min(1, s.progress + Math.abs(delta) / WHEEL_THRESHOLD);
			paint();
			if (s.progress >= 1) return navigate(next.href);
			clearTimeout(s.drainTimer);
			s.drainTimer = setTimeout(drain, DRAIN_DELAY);
		};

		window.addEventListener("wheel", onWheel, { passive: true });
		return () => {
			window.removeEventListener("wheel", onWheel);
			cancelAnimationFrame(s.raf);
			clearTimeout(s.hideTimer);
			reset();
			setShown(false);
		};
	}, [index, router, touchDevice]);

	if (!target || touchDevice) return null;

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
			{`// ${filling ? "keep scrolling" : "scroll again"} ${isNext ? "→" : "←"} ${target.name}`}
			<span
				aria-hidden="true"
				style={{ transform: "scaleX(var(--progress, 0))" }}
				className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-background transition-transform duration-300 ease-out motion-reduce:transition-none"
			/>
		</Link>
	);
};

const ScrollAdvance = () => {
	const pathname = usePathname();
	return <ScrollAdvanceBar key={pathname} />;
};

export default ScrollAdvance;
