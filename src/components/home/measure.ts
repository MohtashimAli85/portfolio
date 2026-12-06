export type Grade = "AAA" | "AA" | "fail";

export interface Contrast {
	ratio: number;
	grade: Grade;
}

export interface TextMetrics {
	size: number;
	leading: number;
}

export interface Guide {
	y: number;
	kind: "base" | "cap";
}

export interface Metrics {
	width: number;
	height: number;
	padding: number;
	rowGap: number;
	columnGap: number;
	column: number;
	number: TextMetrics;
	texts: Record<string, TextMetrics>;
	guides: Guide[];
	numberContrast: Contrast | null;
	lineContrast: Contrast | null;
}

type Rgba = [number, number, number, number];

export const PLACEHOLDER = "—";

export function formatPx(value: number | undefined) {
	return value === undefined ? PLACEHOLDER : String(Math.round(value));
}

export function formatText(metrics: TextMetrics | undefined) {
	return metrics
		? `${Math.round(metrics.size)}/${Math.round(metrics.leading)}`
		: PLACEHOLDER;
}

export function formatContrast(contrast: Contrast | null | undefined) {
	if (!contrast) return PLACEHOLDER;
	return `${contrast.ratio.toFixed(1)}:1 ${contrast.grade === "fail" ? "—" : contrast.grade}`;
}

function parseColor(value: string): Rgba | null {
	const match = value.match(/^(rgba?|color)\((.+)\)$/);
	if (!match) return null;
	const isColorFn = match[1] === "color";
	const parts = match[2]
		.replace("srgb", "")
		.trim()
		.split(/[\s,/]+/);
	const nums = parts.map((part) =>
		part.endsWith("%")
			? Number.parseFloat(part) / 100
			: Number.parseFloat(part),
	);
	if (nums.length < 3 || nums.some(Number.isNaN)) return null;
	const scale = isColorFn ? 255 : 1;
	return [nums[0] * scale, nums[1] * scale, nums[2] * scale, nums[3] ?? 1];
}

function channel(value: number) {
	const s = value / 255;
	return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]: [number, number, number]) {
	return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function resolveBackground(element: Element): [number, number, number] {
	const layers: Rgba[] = [];
	for (let node: Element | null = element; node; node = node.parentElement) {
		const color = parseColor(getComputedStyle(node).backgroundColor);
		if (color && color[3] > 0) layers.push(color);
	}
	let base: [number, number, number] = [0, 0, 0];
	for (const [r, g, b, a] of layers.reverse()) {
		base = [
			r * a + base[0] * (1 - a),
			g * a + base[1] * (1 - a),
			b * a + base[2] * (1 - a),
		];
	}
	return base;
}

function measureContrast(element: HTMLElement): Contrast | null {
	const style = getComputedStyle(element);
	const fg = parseColor(style.color);
	if (!fg) return null;
	const bg = resolveBackground(element);
	const a = fg[3];
	const blended: [number, number, number] = [
		fg[0] * a + bg[0] * (1 - a),
		fg[1] * a + bg[1] * (1 - a),
		fg[2] * a + bg[2] * (1 - a),
	];
	const l1 = luminance(blended);
	const l2 = luminance(bg);
	const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
	const size = Number.parseFloat(style.fontSize);
	const large =
		size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
	const aaa = large ? 4.5 : 7;
	const aa = large ? 3 : 4.5;
	const grade: Grade = ratio >= aaa ? "AAA" : ratio >= aa ? "AA" : "fail";
	return { ratio, grade };
}

function measureText(element: HTMLElement): TextMetrics {
	const style = getComputedStyle(element);
	const size = Number.parseFloat(style.fontSize);
	const leading = Number.parseFloat(style.lineHeight);
	return {
		size,
		leading: Number.isNaN(leading) ? size * 1.2 : leading,
	};
}

function topWithin(element: HTMLElement, root: HTMLElement) {
	let y = 0;
	let node: HTMLElement | null = element;
	while (node && node !== root) {
		y += node.offsetTop;
		node = node.offsetParent as HTMLElement | null;
	}
	return y;
}

function measureGuides(card: HTMLElement) {
	const guides: Guide[] = [];
	const texts: Record<string, TextMetrics> = {};
	for (const element of card.querySelectorAll<HTMLElement>("[data-g]")) {
		const style = getComputedStyle(element);
		const text = measureText(element);
		const edgeTop =
			Number.parseFloat(style.borderTopWidth) +
			Number.parseFloat(style.paddingTop);
		const edgeBottom =
			Number.parseFloat(style.borderBottomWidth) +
			Number.parseFloat(style.paddingBottom);
		const top = topWithin(element, card) + edgeTop;
		const lines = Math.max(
			1,
			Math.round((element.offsetHeight - edgeTop - edgeBottom) / text.leading),
		);
		const name = element.dataset.g ?? "";
		texts[name] = text;
		for (let i = 0; i < lines; i++) {
			const base = top + i * text.leading + text.leading / 2 + text.size * 0.35;
			guides.push({ y: base, kind: "base" });
			if (name === "number") {
				guides.push({ y: base - text.size * 0.7, kind: "cap" });
			}
		}
	}
	return { guides, texts };
}

export function measureCard(card: HTMLElement): Metrics | null {
	const body = card.querySelector<HTMLElement>('[data-m="body"]');
	const tiles = card.querySelector<HTMLElement>('[data-m="tiles"]');
	const number = card.querySelector<HTMLElement>('[data-m="number"]');
	const line = card.querySelector<HTMLElement>('[data-m="line"]');
	const tile = card.querySelector<HTMLElement>('[data-m="tile"]');
	if (!body || !tiles || !number || !line || !tile) return null;
	const bodyStyle = getComputedStyle(body);
	const { guides, texts } = measureGuides(card);
	return {
		width: card.offsetWidth,
		height: card.offsetHeight,
		padding: Number.parseFloat(bodyStyle.paddingLeft),
		rowGap: Number.parseFloat(bodyStyle.rowGap),
		columnGap: Number.parseFloat(getComputedStyle(tiles).columnGap),
		column: tile.offsetWidth,
		number: measureText(number),
		texts,
		guides,
		numberContrast: measureContrast(number),
		lineContrast: measureContrast(line),
	};
}

export function sameMetrics(a: Metrics | null, b: Metrics | null) {
	return JSON.stringify(a) === JSON.stringify(b);
}
