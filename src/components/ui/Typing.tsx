"use client";
import type React from "react";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

interface TypeAnimationProps {
	text: string;
	speed?: number;
}

const MISTAKE_INDEX = 2;
const MISTAKE_CHAR = "n";

const TypeAnimation: React.FC<TypeAnimationProps> = ({ text, speed = 63 }) => {
	const [displayedText, setDisplayedText] = useState("");

	useEffect(() => {
		if (prefersReducedMotion()) {
			setDisplayedText(text);
			return;
		}

		let cancelled = false;
		let timeoutId: ReturnType<typeof setTimeout>;
		const hasMistake = text.length > MISTAKE_INDEX;

		const schedule = (fn: () => void, delay: number) => {
			timeoutId = setTimeout(() => {
				if (!cancelled) fn();
			}, delay);
		};

		const typeFrom = (index: number) => {
			if (index >= text.length) return;
			const typedSoFar = text.slice(0, index + 1);
			setDisplayedText(typedSoFar);

			// deliberate, self-corrected "typo" for personality — only once, early in the string
			if (hasMistake && index === MISTAKE_INDEX) {
				schedule(() => {
					setDisplayedText(typedSoFar + MISTAKE_CHAR);
					schedule(() => {
						setDisplayedText(typedSoFar);
						schedule(() => typeFrom(index + 1), speed);
					}, 500);
				}, speed);
				return;
			}

			schedule(() => typeFrom(index + 1), speed);
		};

		setDisplayedText("");
		schedule(() => typeFrom(0), speed);

		return () => {
			cancelled = true;
			clearTimeout(timeoutId);
		};
	}, [text, speed]);

	return (
		<span>
			<span className="sr-only">{text}</span>
			<span aria-hidden="true">
				{displayedText}
				<span className="animate-blink">|</span>
			</span>
		</span>
	);
};

export default TypeAnimation;
