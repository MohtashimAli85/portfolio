import type * as React from "react";

import { cn } from "@/lib/tailwind.util";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="textarea"
			className={cn(
				"w-full resize-none rounded-md border border-theme-stroke bg-theme-background px-4 py-3 text-sm text-theme-heading-foreground transition-colors placeholder:text-theme-foreground/80 focus-visible:border-primary-background focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-background aria-invalid:border-semantic-error-background md:text-base",
				className,
			)}
			{...props}
		/>
	);
}

export { Textarea };
