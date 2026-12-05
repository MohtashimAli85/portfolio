import type * as React from "react";

import { cn } from "@/lib/tailwind.util";

interface CodeSnippetProps
	extends Omit<React.ComponentProps<"div">, "children"> {
	code: string;
}

function CodeSnippet({ code, className, ...props }: CodeSnippetProps) {
	const lines = code.split("\n");

	return (
		<div
			data-slot="code-snippet"
			className={cn(
				"overflow-x-auto rounded-md border border-theme-stroke bg-theme-background py-4 font-mono text-xs leading-6 md:text-sm",
				className,
			)}
			{...props}
		>
			<div className="table w-full">
				{lines.map((line, index) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: line order is stable and content isn't unique per line
					<div key={index} className="table-row">
						<span className="table-cell w-10 select-none pr-4 pl-4 text-right text-theme-foreground/40">
							{index + 1}
						</span>
						<span className="table-cell whitespace-pre pr-4 text-theme-foreground">
							{line || " "}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

export { CodeSnippet };
