import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<section className="grid h-full place-content-center gap-6 px-6 py-20 text-center">
			<p className="font-mono text-sm text-indigo-400">{"//"} error 404</p>
			<h1 className="text-3xl text-theme-heading-foreground md:text-5xl">
				Page not found
			</h1>
			<p className="text-theme-foreground">
				{"//"} this route doesn&apos;t exist, or it has moved
			</p>
			<div>
				<Link
					href="/"
					className="inline-flex min-h-10 items-center rounded-md bg-primary-background px-4 py-2 text-primary-inverted transition-colors hover:bg-primary-hover"
				>
					go-home
				</Link>
			</div>
		</section>
	);
}
