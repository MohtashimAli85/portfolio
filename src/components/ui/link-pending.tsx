"use client";
import { useLinkStatus } from "next/link";
import { cn } from "@/lib/tailwind.util";

export const PendingDot = ({ className }: { className?: string }) => (
	<span
		aria-hidden="true"
		className={cn(
			"link-pending pointer-events-none absolute size-1.5 rounded-full bg-primary-background",
			className,
		)}
	/>
);

export const LinkPending = ({ className }: { className?: string }) => {
	const { pending } = useLinkStatus();
	return pending ? <PendingDot className={className} /> : null;
};
