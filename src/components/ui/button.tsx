import type React from "react";
import { cloneElement, forwardRef, isValidElement } from "react";
import { cn } from "@/lib/tailwind.util";

const variants = {
	ghost: "",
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
	"inline-flex min-h-10 cursor-pointer items-center justify-center px-3 py-2 rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-60";
type ChildProps = { ref?: React.Ref<HTMLElement> } & Record<string, unknown>;

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
	if (typeof ref === "function") ref(node);
	else if (ref) ref.current = node;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{ className, variant = "primary", size, asChild, children, ...props },
		ref,
	) => {
		if (asChild && isValidElement<ChildProps>(children)) {
			const childRef = children.props.ref;

			return cloneElement(children, {
				...props,
				className: cn(defaultClassName, variants[variant], className),
				ref: ref
					? (node: HTMLElement | null) => {
							assignRef(ref, node as HTMLButtonElement | null);
							assignRef(childRef, node);
						}
					: childRef,
			});
		}

		return (
			<button
				className={cn(defaultClassName, variants[variant], className)}
				ref={ref}
				{...props}
			>
				{children}
			</button>
		);
	},
);

Button.displayName = "Button";

export { Button };
