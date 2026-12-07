import { cn } from "@/lib/tailwind.util";
import LayerStage from "./layer-stage";

export default function FeaturedWork({ className }: { className?: string }) {
	return (
		<div className={cn("w-full", className)}>
			<div className="w-full max-w-160 xl:mx-auto">
				<div className="relative aspect-[7/8] w-full overflow-hidden [container-type:inline-size] min-[480px]:aspect-[13/10] md:aspect-[4/3]">
					<div
						aria-hidden="true"
						className="absolute top-0 right-0 size-[80%] rounded-full bg-[radial-gradient(closest-side,var(--color-primary-background),transparent)] opacity-30"
					/>
					<div
						aria-hidden="true"
						className="absolute bottom-0 left-0 size-[85%] rounded-full bg-[radial-gradient(closest-side,var(--color-primitive-indigo-500),transparent)] opacity-30"
					/>
					<LayerStage />
				</div>
				<p className="mt-1 pl-[3%] text-theme-foreground text-xs">
					{"//"} hover a layer · every value is measured live
				</p>
			</div>
		</div>
	);
}
