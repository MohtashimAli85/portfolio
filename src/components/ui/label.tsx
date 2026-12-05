import type * as React from "react";

import { cn } from "@/lib/tailwind.util";

function Label({ className, ...props }: React.ComponentProps<"label">) {
	return (
		// biome-ignore lint/a11y/noLabelWithoutControl: generic wrapper — htmlFor/children are supplied by callers
		<label
			data-slot="label"
			className={cn(
				"block font-mono text-sm text-theme-foreground md:text-base",
				className,
			)}
			{...props}
		/>
	);
}

export { Label };
