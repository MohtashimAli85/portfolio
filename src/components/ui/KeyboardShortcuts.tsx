"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Router = ReturnType<typeof useRouter>;

interface Shortcut {
	action: string;
	keybinding: string;
	handler: () => void;
	matches: (e: KeyboardEvent) => boolean;
}

const GITHUB_URL = "https://github.com/MohtashimAli85";

function getShortcuts(router: Router): Shortcut[] {
	return [
		{
			action: "Go to Projects",
			keybinding: "Ctrl + P",
			handler: () => router.push("/projects"),
			matches: (e) => e.key.toLowerCase() === "p" && !e.shiftKey,
		},
		{
			action: "Go to Profile",
			keybinding: "Ctrl + G",
			handler: () => router.push("/profile/professional/spark-ai"),
			matches: (e) => e.key.toLowerCase() === "g" && !e.shiftKey,
		},
		{
			action: "Open Contact",
			keybinding: "Ctrl + Shift + C",
			handler: () => router.push("/contact-me"),
			matches: (e) => e.key.toLowerCase() === "c" && e.shiftKey,
		},
		{
			action: "View GitHub",
			keybinding: "Ctrl + Shift + G",
			handler: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer"),
			matches: (e) => e.key.toLowerCase() === "g" && e.shiftKey,
		},
	];
}

function isEditable(target: EventTarget | null) {
	if (!(target instanceof HTMLElement)) return false;
	return (
		target.isContentEditable ||
		target.closest("input, textarea, select, [contenteditable='true']") !== null
	);
}

const KeyboardShortcuts = () => {
	const router = useRouter();
	const [mounted, setMounted] = useState(false);
	const shortcuts = getShortcuts(router);

	useEffect(() => {
		setMounted(true);

		const handleKeyPress = (e: KeyboardEvent) => {
			if (!(e.ctrlKey || e.metaKey) || e.altKey || e.defaultPrevented) return;
			if (isEditable(e.target)) return;

			const shortcut = getShortcuts(router).find((s) => s.matches(e));
			if (!shortcut) return;
			e.preventDefault();
			shortcut.handler();
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => window.removeEventListener("keydown", handleKeyPress);
	}, [router]);

	if (!mounted) return null;

	return (
		<div className="grid size-full place-content-center">
			<ul className="space-y-1.5 text-sm 2xl:text-base">
				{shortcuts.map((shortcut) => (
					<li key={shortcut.action}>
						<button
							type="button"
							onClick={shortcut.handler}
							className="flex min-h-10 w-full cursor-pointer items-center gap-8 rounded-sm text-left text-theme-foreground transition-colors hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-background"
						>
							<span>{shortcut.action}</span>
							<span className="ml-auto">{shortcut.keybinding}</span>
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default KeyboardShortcuts;
