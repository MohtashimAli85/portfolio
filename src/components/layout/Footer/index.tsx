import Github from "@/app/icons/social/github";
import Linkedin from "@/app/icons/social/linkedin";

const Footer = () => {
	return (
		<footer className="h-12.5 relative z-20   border-t border-theme-stroke flex items-center justify-between">
			<div className="h-full items-center flex-1 md:flex-none flex justify-between pl-[22px] md:border-r border-theme-stroke text-theme-foreground">
				<p className="whitespace-nowrap pr-4">find me in:</p>
				<div className="flex h-full">
					<a
						target="_blank"
						href="https://github.com/mohtashimali85"
						data-umami-event="github-click"
						aria-label="GitHub (opens in a new tab)"
						className="md:hidden border-l border-theme-stroke w-[20px] grid place-content-center px-[20px] [&>svg]:w-[20px] h-full text-theme-foreground transition-colors hover:bg-primary-light "
						rel="noopener noreferrer"
					>
						<Github />
					</a>
					<a
						target="_blank"
						href="https://www.linkedin.com/in/mohtashim-ali85/"
						data-umami-event="linkedin-click"
						aria-label="LinkedIn (opens in a new tab)"
						className="border-l border-theme-stroke w-[20px] grid place-content-center px-[20px] [&>svg]:w-[20px] h-full text-theme-foreground transition-colors hover:bg-primary-light "
						rel="noopener noreferrer"
					>
						<Linkedin />
					</a>
				</div>
			</div>
			<div className="border-l hidden md:block border-theme-stroke basis-[8.58%]  h-full ">
				<a
					target="_blank"
					href="https://github.com/mohtashimali85"
					data-umami-event="github-click"
					className="px-[22px] text-theme-foreground transition-colors hover:bg-primary-light h-full flex items-center gap-1"
					rel="noopener noreferrer"
				>
					@MohtashimAli85 <Github />
				</a>
			</div>
		</footer>
	);
};

export default Footer;
