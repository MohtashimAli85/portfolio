"use client";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

interface TerminalTypingProps {
	lines: string[];
	speed?: number;
}

interface LineLink {
	start: number;
	end: number;
	href: string;
	label: string;
}

interface ParsedLine {
	display: string;
	links: LineLink[];
}

// Markdown-style `[label](url)` inside a line becomes a real link once
// `label` has fully typed in — the component stays generic; the linking
// itself lives entirely in the `lines` data passed in by the caller.
const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

function parseLine(line: string): ParsedLine {
	const links: LineLink[] = [];
	let display = "";
	let lastIndex = 0;

	for (const match of line.matchAll(LINK_PATTERN)) {
		const [full, label, href] = match;
		const matchIndex = match.index ?? 0;
		display += line.slice(lastIndex, matchIndex);
		links.push({
			start: display.length,
			end: display.length + label.length,
			href,
			label,
		});
		display += label;
		lastIndex = matchIndex + full.length;
	}
	display += line.slice(lastIndex);

	return { display, links };
}

function renderWithLinks(text: string, links: LineLink[]): ReactNode {
	if (links.length === 0) return <span aria-hidden="true">{text}</span>;

	const nodes: ReactNode[] = [];
	let cursor = 0;

	for (const link of links) {
		if (link.start >= text.length) break; // link hasn't started typing in yet
		if (link.start > cursor)
			nodes.push(
				<span key={`${cursor}-text`} aria-hidden="true">
					{text.slice(cursor, link.start)}
				</span>,
			);

		const end = Math.min(link.end, text.length);
		nodes.push(
			<a
				key={link.href}
				href={link.href}
				aria-label={link.label}
				target="_blank"
				rel="noopener noreferrer"
				className="text-theme-link-foreground underline underline-offset-2 hover:text-theme-link-hover-foreground"
			>
				{text.slice(link.start, end)}
			</a>,
		);
		cursor = end;
	}
	if (cursor < text.length)
		nodes.push(
			<span key={`${cursor}-tail`} aria-hidden="true">
				{text.slice(cursor)}
			</span>,
		);

	return nodes;
}

function Line({ text, links }: { text: string; links: LineLink[] }) {
	if (text.startsWith("$ ")) {
		return (
			<>
				<span aria-hidden="true" className="text-emerald-400">
					$
				</span>
				<span aria-hidden="true" className="text-theme-heading-foreground">
					{text.slice(1)}
				</span>
			</>
		);
	}
	if (text.startsWith("> ")) {
		return (
			<span className="text-theme-foreground">
				{renderWithLinks(text, links)}
			</span>
		);
	}
	return <span>{renderWithLinks(text, links)}</span>;
}

export default function TerminalTyping({
	lines,
	speed = 55,
}: TerminalTypingProps) {
	const parsedLines = useMemo(() => lines.map(parseLine), [lines]);
	const fullText = useMemo(
		() => parsedLines.map((p) => p.display).join("\n"),
		[parsedLines],
	);

	const [displayedText, setDisplayedText] = useState("");
	const [done, setDone] = useState(false);

	useEffect(() => {
		if (prefersReducedMotion()) {
			setDisplayedText(fullText);
			setDone(true);
			return;
		}

		let charIndex = 0;
		const typingInterval = setInterval(() => {
			charIndex += 1;
			setDisplayedText(fullText.slice(0, charIndex));
			if (charIndex >= fullText.length) {
				clearInterval(typingInterval);
				setDone(true);
			}
		}, speed);

		return () => clearInterval(typingInterval);
	}, [fullText, speed]);

	const displayedLines = displayedText.split("\n");

	return (
		<div className="w-full mx-auto max-w-md lg:max-w-lg xl:max-w-2xl rounded-lg border border-theme-stroke bg-theme-background/70 backdrop-blur-sm overflow-hidden transition-shadow duration-300 ease-out hover:shadow-[0px_5px_rgba(255,161,173,0.4),0px_10px_rgba(255,161,173,0.3),0px_15px_rgba(255,161,173,0.2),0px_20px_rgba(255,161,173,0.1),0px_25px_rgba(255,161,173,0.05)]">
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
				<span className="ml-2 text-xs text-theme-foreground">zsh</span>
			</div>
			<div
				className="p-4 font-mono text-xs leading-relaxed sm:text-sm"
				style={{ minHeight: `${lines.length * 35}px` }}
			>
				<div className="sr-only">
					{parsedLines.map((parsed, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed, ordered lines that are never reordered or filtered.
						<p key={i}>{parsed.display}</p>
					))}
				</div>
				{displayedLines.map((line, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: lines are a fixed, ordered reveal of `fullText` — never reordered or filtered, so position is a stable identity.
					<div key={i} className="min-h-[1.75em]">
						<Line text={line} links={parsedLines[i]?.links ?? []} />
						{i === displayedLines.length - 1 && (
							<span
								aria-hidden="true"
								className={`text-theme-heading-foreground ${done ? "animate-blink" : ""}`}
							>
								{done ? "|" : <span className="animate-blink">|</span>}
							</span>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
