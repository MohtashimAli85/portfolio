/** biome-ignore-all lint/suspicious/noExplicitAny: no need to define type */
import React from "react";

type SlotProps = React.DetailedHTMLProps<
	React.HTMLAttributes<HTMLElement>,
	HTMLElement
> & {
	children?: React.ReactNode;
	ref?: React.Ref<unknown>;
};

function composeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
	return (node: T | null) => {
		const cleanups: (() => void)[] = [];

		refs.forEach((ref) => {
			if (typeof ref === "function") {
				const cleanup = ref(node);
				if (typeof cleanup === "function") {
					cleanups.push(cleanup);
				}
			} else if (ref != null) {
				(ref as React.RefObject<T | null>).current = node;
			}
		});

		return () => {
			cleanups.forEach((cleanup) => {
				cleanup();
			});
		};
	};
}

function mergeProps(
	slotProps: Record<string, any>,
	childProps: Record<string, any>,
) {
	const overrideProps = { ...childProps };

	for (const propName in childProps) {
		const slotValue = slotProps[propName];
		const childValue = childProps[propName];

		const isEventHandler = /^on[A-Z]/.test(propName);

		if (isEventHandler) {
			if (slotValue && childValue) {
				overrideProps[propName] = (event: Event, ...args: unknown[]) => {
					childValue(event, ...args);
					if (!event.defaultPrevented) {
						slotValue(event, ...args);
					}
				};
			} else if (slotValue) {
				overrideProps[propName] = slotValue;
			}
			continue;
		}

		if (propName === "style") {
			overrideProps[propName] = { ...slotValue, ...childValue };
			continue;
		}

		if (propName === "className") {
			overrideProps[propName] = [slotValue, childValue]
				.filter(Boolean)
				.join(" ");
		}
	}

	return { ...slotProps, ...overrideProps };
}

function Slot({ children, ref, ...slotProps }: SlotProps) {
	console.log("[Slot] render", { children, ref, slotProps });

	if (!React.isValidElement(children)) {
		return React.Children.count(children) > 1
			? React.Children.only(null)
			: null;
	}

	if (children.type === React.Fragment) {
		console.error(
			"[Slot]: A React.Fragment cannot be passed as a child to a Slot.",
		);
		return null;
	}

	const childRef = (children.props as any).ref || (children as any).ref;
	const mergedProps = mergeProps(slotProps, children.props as any);

	const composedRef = ref ? composeRefs(ref, childRef) : childRef;

	mergedProps.ref = composedRef;

	console.log("[Slot] mergedProps", mergedProps);

	return React.cloneElement(children, mergedProps);
}

Slot.displayName = "Slot";

export { Slot };
