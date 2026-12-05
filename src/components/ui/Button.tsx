import type React from "react";
import { cloneElement, forwardRef, isValidElement } from "react";
import { cn } from "@/lib/tailwind.util";

const variants = {
	secondary: "bg-slate-600 hover:bg-slate-500",
	primary:
		"bg-primary-background text-primary-inverted hover:bg-primary-hover hover:text-primary-hover-inverted",
} as const;

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: keyof typeof variants;
	size?: string;
	asChild?: boolean;
}
const defaultClassName =
	"cursor-pointer px-3 py-2 rounded-md transition-colors";
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{ className, variant = "primary", size, asChild, children, ...props },
		ref,
	) => {
		if (asChild && isValidElement(children)) {
			// Get the child's existing ref if it has one
			const childRef = (children as any).ref;

			return cloneElement(children, {
				...props,
				className: cn(defaultClassName, variants[variant], className),
				ref: ref
					? (node: any) => {
							// Handle both forwarded ref and child's ref
							if (typeof ref === "function") ref(node);
							else if (ref) ref.current = node;

							if (typeof childRef === "function") childRef(node);
							else if (childRef) childRef.current = node;
						}
					: childRef,
			} as any);
		}

		return (
			<button className={cn(defaultClassName, className)} ref={ref} {...props}>
				{children}
			</button>
		);
	},
);

Button.displayName = "Button";

export { Button };
