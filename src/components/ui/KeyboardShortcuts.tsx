"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Shortcut {
	action: string;
	keybinding: string;
	handler?: () => void;
}

const KeyboardShortcuts = () => {
	const router = useRouter();
	const [mounted, setMounted] = useState(false);

	const shortcuts: Shortcut[] = [
		{
			action: "Go to Projects",
			keybinding: "Ctrl + P",
			handler: () => router.push("/projects"),
		},
		{
			action: "Go to Profile",
			keybinding: "Ctrl + G",
			handler: () => router.push("/profile/personal"),
		},
		{
			action: "Open Contact",
			keybinding: "Ctrl + Shift + C",
			handler: () => router.push("/contact-me"),
		},
		{
			action: "View GitHub",
			keybinding: "Ctrl + Shift + G",
			handler: () => window.open("https://github.com/MohtashimAli85", "_blank"),
		},
	];

	useEffect(() => {
		setMounted(true);

		const handleKeyPress = (e: KeyboardEvent) => {
			if (e.ctrlKey || e.metaKey) {
				switch (true) {
					case e.key === "p":
						e.preventDefault();
						router.push("/projects");
						break;
					case e.key === "g" && !e.shiftKey:
						e.preventDefault();
						router.push("/profile/personal");
						break;
					case e.key === "c" && e.shiftKey:
						e.preventDefault();
						router.push("/contact-me");
						break;
					case e.key === "g" && e.shiftKey:
						e.preventDefault();
						window.open("https://github.com/MohtashimAli85", "_blank");
						break;
				}
			}
		};

		window.addEventListener("keydown", handleKeyPress);
		return () => window.removeEventListener("keydown", handleKeyPress);
	}, [router]);

	if (!mounted) return null;

	return (
		<div className="grid place-content-center size-full">
			<div className="space-y-1.5 text-sm 2xl:text-base">
				{shortcuts.map((shortcut, index) => (
					<div
						key={index}
						className="flex gap-8  hover:text-slate-300 transition-colors cursor-pointer"
						onClick={shortcut.handler}
					>
						<span className="text-left text-theme-foreground">
							{shortcut.action}
						</span>
						<span className="text-slate-500  ">{shortcut.keybinding}</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default KeyboardShortcuts;
