"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import navbarRoutes from "./header/navbar/routes";

const EDGE = 2;
const TRIGGER_DISTANCE = 220;
const GESTURE_GAP = 300;
const NEW_GESTURE_HOLD = 100;
const NEW_GESTURE_JUMP = 1.4;
const NEW_GESTURE_TREND = 1.15;
const NEW_GESTURE_MIN = 30;
const NEW_GESTURE_SILENCE = 150;
const NON_DECAY_SHARE = 0.25;
const DRAIN_DELAY = 250;
const DRAIN_STEP = 0.06;
const EASE = 0.2;
const SNAP = 0.001;
const HIDDEN = 0.01;
const SETTLE = 500;
const ARRIVE_TIMEOUT = 1500;
const TOUCH_QUERY = "(hover: none), (pointer: coarse)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const OPEN_UI =
	"dialog[open], [aria-controls='mobile-menu'][aria-expanded='true']";
const FIELDS = "input, textarea, select, [contenteditable]";
const IGNORE = '[data-scroll-advance="ignore"]';
const SWIPE_MIN = 80;
const SWIPE_MAX_MS = 700;
const SWIPE_Y_MIN = 70;
const SWIPE_Y_MAX_MS = 800;
const SWIPE_EDGE = 24;

const gate = {
	held: false,
	lastWheel: 0,
	heldAt: 0,
	recent: [0, 0, 0],
	gestureId: 0,
	arrivalGestureId: -1,
};
let arrive: (() => void) | null = null;

type Href = (typeof navbarRoutes)[number]["href"];

const firstSegment = (path: string) => path.split("/").filter(Boolean)[0];

const isRise = (recent: number[]) => {
	const [older, prev, cur] = recent;
	return (
		cur >= NEW_GESTURE_MIN &&
		cur > prev * NEW_GESTURE_JUMP &&
		prev > older * NEW_GESTURE_TREND
	);
};

const isNewGesture = (recent: number[], heldFor: number) =>
	heldFor >= NEW_GESTURE_HOLD && isRise(recent);

const mainOf = (target: EventTarget | null) =>
	target instanceof Element ? target.closest("main") : null;

const resolveTarget = (
	target: EventTarget | null,
	x: number,
	y: number,
): Element | null => {
	const t = target instanceof Element ? target : null;
	if (t?.closest("main")) return t;
	const hit = document.elementFromPoint(x, y);
	if (hit?.closest("main")) return hit;
	const main = document.querySelector("main");
	if (!main) return null;
	const r = main.getBoundingClientRect();
	return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
		? main
		: null;
};

const canScroll = (el: Element, dir: 1 | -1) => {
	const { overflowY } = getComputedStyle(el);
	if (overflowY !== "auto" && overflowY !== "scroll") return false;
	if (el.scrollHeight - el.clientHeight <= EDGE) return false;
	return dir > 0
		? el.scrollTop + el.clientHeight < el.scrollHeight - EDGE
		: el.scrollTop > EDGE;
};

const chainCanScroll = (
	target: EventTarget | null,
	main: Element,
	dir: 1 | -1,
) => {
	let node = target instanceof Element ? target : null;
	while (node) {
		if (canScroll(node, dir)) return true;
		if (node === main) return false;
		node = node.parentElement;
	}
	return false;
};

const blockedBy = (target: EventTarget | null) => {
	if (document.querySelector(OPEN_UI)) return true;
	if (!(target instanceof Element)) return false;
	if (target.closest(IGNORE)) return true;
	const field = target.closest(FIELDS);
	return field !== null && field === document.activeElement;
};

type Transition =
	| "view-transition"
	| "reduced-motion"
	| "no-view-transition-api";

type Router = ReturnType<typeof useRouter>;

type Swipe = {
	x: number;
	y: number;
	t: number;
	el: Element | null;
	main: Element | null;
	atTopAtStart: boolean;
	atBottomAtStart: boolean;
	scrollsX: boolean;
	ignored: boolean;
};

type SwipeVerdict = { axis: "x" | "y"; d: 1 | -1 } | null;

const transitionTo = (
	router: Router,
	href: Href,
	dir: "next" | "prev",
	axis: "x" | "y",
): Transition => {
	const reduced = window.matchMedia(REDUCED_QUERY).matches;
	if (reduced || !("startViewTransition" in document)) {
		router.push(href);
		return reduced ? "reduced-motion" : "no-view-transition-api";
	}
	document.documentElement.dataset.direction = dir;
	document.documentElement.dataset.axis = axis;
	document.startViewTransition(
		() =>
			new Promise<void>((resolve) => {
				const timer = setTimeout(() => {
					resolve();
				}, ARRIVE_TIMEOUT);
				arrive = () => {
					clearTimeout(timer);
					resolve();
				};
				router.push(href);
			}),
	);
	return "view-transition";
};

const scrollsX = (el: Element, main: Element) => {
	for (let node: Element | null = el; node; node = node.parentElement) {
		const { overflowX } = getComputedStyle(node);
		if (
			(overflowX === "auto" || overflowX === "scroll") &&
			node.scrollWidth - node.clientWidth > EDGE
		)
			return true;
		if (node === main) break;
	}
	return false;
};

const touchStartIgnored = (el: Element | null) => {
	const main = mainOf(el);
	if (!el || !main) return true;
	if (document.querySelector(OPEN_UI)) return true;
	return el.closest(`${FIELDS}, ${IGNORE}`) !== null;
};

const horizontalVerdict = (
	start: Swipe,
	dx: number,
	dt: number,
	lockUntil: number,
): SwipeVerdict => {
	if (start.x < SWIPE_EDGE || start.x > window.innerWidth - SWIPE_EDGE)
		return null;
	if (start.scrollsX) return null;
	if (Math.abs(dx) < SWIPE_MIN) return null;
	if (dt > SWIPE_MAX_MS) return null;
	if (performance.now() < lockUntil) return null;
	return { axis: "x", d: dx < 0 ? 1 : -1 };
};

const verticalVerdict = (
	start: Swipe,
	dy: number,
	dt: number,
	lockUntil: number,
): SwipeVerdict => {
	if (Math.abs(dy) < SWIPE_Y_MIN) return null;
	if (dt > SWIPE_Y_MAX_MS) return null;
	if (!start.main) return null;
	if (dy > 0) {
		if (!start.atTopAtStart || chainCanScroll(start.el, start.main, -1))
			return null;
		if (performance.now() < lockUntil) return null;
		return { axis: "y", d: -1 };
	}
	if (!start.atBottomAtStart || chainCanScroll(start.el, start.main, 1))
		return null;
	if (performance.now() < lockUntil) return null;
	return { axis: "y", d: 1 };
};

const swipeVerdict = (
	start: Swipe,
	dx: number,
	dy: number,
	dt: number,
	lockUntil: number,
): SwipeVerdict => {
	if (start.ignored || !start.main) return null;
	const ax = Math.abs(dx);
	const ay = Math.abs(dy);
	if (ax >= 2 * ay) return horizontalVerdict(start, dx, dt, lockUntil);
	if (ay >= 1.5 * ax) return verticalVerdict(start, dy, dt, lockUntil);
	return null;
};

const ScrollAdvanceBar = () => {
	const pathname = usePathname();
	const router = useRouter();
	const barRef = useRef<HTMLAnchorElement>(null);
	const gesture = useRef({
		target: 0,
		displayed: 0,
		distance: 0,
		draining: false,
		dir: 0,
		lockUntil: 0,
		raf: 0,
		drainTimer: undefined as ReturnType<typeof setTimeout> | undefined,
	});
	const [shown, setShown] = useState(false);
	const [direction, setDirection] = useState<"next" | "prev">("next");
	const [touchDevice, setTouchDevice] = useState(false);

	const current = firstSegment(pathname);
	const index = navbarRoutes.findIndex((route) =>
		route.href === "/"
			? pathname === "/"
			: firstSegment(route.href) === current,
	);
	const target =
		index < 0
			? undefined
			: navbarRoutes[
					(index + (direction === "next" ? 1 : -1) + navbarRoutes.length) %
						navbarRoutes.length
				];

	useEffect(() => {
		const mq = window.matchMedia(TOUCH_QUERY);
		const sync = () => setTouchDevice(mq.matches);
		sync();
		mq.addEventListener("change", sync);
		return () => mq.removeEventListener("change", sync);
	}, []);

	useEffect(() => {
		gesture.current.lockUntil = performance.now() + SETTLE;
		arrive?.();
		arrive = null;
	}, []);

	useEffect(() => {
		if (index < 0) return;
		const count = navbarRoutes.length;
		for (const route of [
			navbarRoutes[(index - 1 + count) % count],
			navbarRoutes[(index + 1) % count],
		]) {
			if (route) router.prefetch(route.href);
		}
	}, [index, router]);

	useEffect(() => {
		if (index < 0 || touchDevice) return;
		const s = gesture.current;
		let pending: { href: Href; d: 1 | -1 } | null = null;
		let pendingTimer: ReturnType<typeof setTimeout> | undefined;

		const write = () => {
			barRef.current?.style.setProperty("--progress", String(s.displayed));
		};

		const clear = () => {
			clearTimeout(s.drainTimer);
			cancelAnimationFrame(s.raf);
			clearTimeout(pendingTimer);
			pendingTimer = undefined;
			pending = null;
			s.raf = 0;
			s.dir = 0;
			s.distance = 0;
			s.draining = false;
			s.target = 0;
			s.displayed = 0;
			write();
			setShown(false);
		};

		const frame = () => {
			s.raf = 0;
			if (s.draining) s.target = Math.max(0, s.target - DRAIN_STEP);
			s.displayed += (s.target - s.displayed) * EASE;
			if (Math.abs(s.target - s.displayed) <= SNAP) s.displayed = s.target;
			write();
			if (s.target === 0 && s.displayed < HIDDEN) {
				s.displayed = 0;
				write();
				s.dir = 0;
				s.draining = false;
				setShown(false);
				return;
			}
			if (s.draining || s.displayed !== s.target) {
				s.raf = requestAnimationFrame(frame);
			}
		};

		const ensureFrame = () => {
			if (!s.raf) s.raf = requestAnimationFrame(frame);
		};

		const startDrain = () => {
			if (pending) return;
			s.draining = true;
			ensureFrame();
		};

		const navigate = (href: Href, dir: "next" | "prev") => {
			clear();
			gate.held = true;
			gate.heldAt = performance.now();
			s.lockUntil = performance.now() + SETTLE;
			transitionTo(router, href, dir, "y");
		};

		const fire = (href: Href, d: 1 | -1) => {
			navigate(href, d > 0 ? "next" : "prev");
		};

		const armPending = (href: Href, d: 1 | -1) => {
			pending = { href, d };
			const wait = (ms: number) => {
				pendingTimer = setTimeout(() => {
					const left = s.lockUntil - performance.now();
					if (left > 1) return wait(left);
					const p = pending;
					pending = null;
					pendingTimer = undefined;
					if (p && s.target >= 1 && s.dir === p.d) fire(p.href, p.d);
				}, ms);
			};
			wait(s.lockUntil - performance.now());
		};

		const onWheel = (e: WheelEvent) => {
			const now = performance.now();
			const silent = now - gate.lastWheel;
			gate.lastWheel = now;
			const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
			const delta = e.deltaY * unit;
			gate.recent.shift();
			gate.recent.push(Math.abs(delta));
			if (silent >= NEW_GESTURE_SILENCE || isRise(gate.recent)) {
				gate.gestureId++;
			}
			const effective = resolveTarget(e.target, e.clientX, e.clientY);
			const main = mainOf(effective);
			if (!main) return;
			if (e.ctrlKey) return;
			if (blockedBy(effective)) return;
			if (gate.held) {
				const via =
					silent >= GESTURE_GAP
						? "silence"
						: isNewGesture(gate.recent, now - gate.heldAt)
							? "new-gesture"
							: null;
				if (via) {
					gate.held = false;
				}
			}
			if (gate.held) return;
			if (!delta) return;
			const d = delta > 0 ? 1 : -1;
			const next =
				index < 0
					? undefined
					: navbarRoutes[
							(index + d + navbarRoutes.length) % navbarRoutes.length
						];
			if (chainCanScroll(effective, main, d)) {
				gate.arrivalGestureId = gate.gestureId;
				if (s.dir) clear();
				return;
			}
			if (!next) {
				if (s.dir) clear();
				return;
			}
			const mag = Math.abs(delta);
			let weight = 1;
			if (gate.arrivalGestureId === gate.gestureId) {
				weight = mag < gate.recent[1] ? 0 : NON_DECAY_SHARE;
			}
			if (s.dir !== d) {
				clear();
				s.dir = d;
			}
			if (weight > 0) {
				setDirection(d > 0 ? "next" : "prev");
				setShown(true);
			}

			s.draining = false;
			clearTimeout(s.drainTimer);
			s.drainTimer = setTimeout(startDrain, DRAIN_DELAY);
			s.distance += mag * weight;
			s.target = Math.min(1, s.distance / TRIGGER_DISTANCE);
			if (s.target >= 1) {
				if (now >= s.lockUntil) fire(next.href, d);
				else {
					if (!pending) armPending(next.href, d);
					ensureFrame();
				}
				return;
			}
			ensureFrame();
		};

		window.addEventListener("wheel", onWheel, { passive: true });
		return () => {
			window.removeEventListener("wheel", onWheel);
			clear();
		};
	}, [index, router, touchDevice]);

	useEffect(() => {
		if (index < 0 || !touchDevice) return;
		const count = navbarRoutes.length;
		const s = gesture.current;
		let swipe: Swipe | null = null;

		const onStart = (e: TouchEvent) => {
			if (e.touches.length !== 1) {
				if (swipe) swipe.ignored = true;
				return;
			}
			const touch = e.touches[0];
			const el = resolveTarget(e.target, touch.clientX, touch.clientY);
			const main = mainOf(el);
			swipe = {
				x: touch.clientX,
				y: touch.clientY,
				t: performance.now(),
				el,
				main,
				atTopAtStart: main ? !chainCanScroll(el, main, -1) : false,
				atBottomAtStart: main ? !chainCanScroll(el, main, 1) : false,
				scrollsX: el && main ? scrollsX(el, main) : false,
				ignored: touchStartIgnored(el),
			};
		};

		const onMove = (e: TouchEvent) => {
			if (swipe && e.touches.length > 1) swipe.ignored = true;
		};

		const onEnd = (e: TouchEvent) => {
			const start = swipe;
			swipe = null;
			const end = e.changedTouches[0];
			if (!start || !end) return;
			const dx = end.clientX - start.x;
			const dy = end.clientY - start.y;
			const dt = performance.now() - start.t;
			const verdict = swipeVerdict(start, dx, dy, dt, s.lockUntil);
			if (!verdict) return;
			s.lockUntil = performance.now() + SETTLE;
			transitionTo(
				router,
				navbarRoutes[(index + verdict.d + count) % count].href,
				verdict.d > 0 ? "next" : "prev",
				verdict.axis,
			);
		};

		window.addEventListener("touchstart", onStart, { passive: true });
		window.addEventListener("touchmove", onMove, { passive: true });
		window.addEventListener("touchend", onEnd, { passive: true });
		return () => {
			window.removeEventListener("touchstart", onStart);
			window.removeEventListener("touchmove", onMove);
			window.removeEventListener("touchend", onEnd);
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
			{`// keep scrolling ${isNext ? "→" : "←"} ${target.name}`}
			<span
				aria-hidden="true"
				style={{ transform: "scaleX(var(--progress, 0))" }}
				className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-background"
			/>
		</Link>
	);
};

const ScrollAdvance = () => {
	const pathname = usePathname();
	return <ScrollAdvanceBar key={pathname} />;
};

export default ScrollAdvance;
