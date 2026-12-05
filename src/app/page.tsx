import {
	githubUrl,
	jobTitle,
	linkedinUrl,
	siteDescription,
	siteName,
	siteUrl,
} from "@/lib/seo";
import Shadow from "../components/ui/Shadow";
import TerminalTyping from "../components/ui/TerminalTyping";
import Typing from "../components/ui/Typing";

interface CodeLinkProps {
	name: string;
	value: string;
	href: string;
	download?: string;
	target?: string;
	rel?: string;
	className?: string;
}

const TAP_TARGET = "inline-block py-3 -my-3";

function CodeLink({
	name,
	value,
	href,
	download,
	target,
	rel,
	className,
}: CodeLinkProps) {
	return (
		<p className="break-all font-medium text-salmon ">
			<span className="text-indigo-400">const </span>
			<span className="text-teal-400"> {name} </span>
			<span className="text-white">= </span>
			<span className="text-theme-link-foreground ">
				<a
					href={href}
					download={download}
					target={target}
					rel={rel}
					className={className}
				>
					&quot;{value}&quot;
				</a>
			</span>
		</p>
	);
}

const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: siteName,
	jobTitle,
	description: siteDescription,
	url: siteUrl,
	sameAs: [githubUrl, linkedinUrl],
	worksFor: { "@type": "Organization", name: "Spark AI" },
	address: { "@type": "PostalAddress", addressCountry: "PK" },
	knowsAbout: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
};

export default function Home() {
	return (
		<section className="flex h-full items-center px-5 py-20 lg:ml-80 lg:mr-40.5 xl:px-0  md:py-24 ">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD with "<" escaped
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<div className="flex flex-wrap xl:flex-nowrap gap-4 size-full  ">
				<div className="relative max-h-127.5 self-center z-0 flex w-full flex-col justify-between xl:basis-1/2 space-y-6 md:space-y-20">
					<Shadow color="primary" top={0} left={-15} className=" md:hidden" />
					<Shadow
						color="secondary"
						top={150}
						right={-15}
						className="md:hidden"
					/>
					<div className="space-y-3">
						<p className="text-base text-theme-foreground md:text-xl">
							Hi all, I am
						</p>
						<h1 className="text-3xl sm:text-4xl leading-tight md:text-5xl lg:text-6xl text-theme-heading-foreground">
							Mohtashim Ali
						</h1>
						<h2 className="text-xl text-indigo-400 sm:text-2xl md:text-3xl md:text-secondary">
							{">  "}
							<Typing text="Lead Frontend Engineer" />
						</h2>
						<p className="text-sm text-theme-foreground md:text-base">
							{"//"} Your Next Dev — 4+ years building production frontends
						</p>
					</div>
					<div className="space-y-4 text-xs sm:text-sm md:text-base">
						<p className="wrap-break-word text-theme-foreground">
							{"//"} get in touch
						</p>
						<CodeLink
							name="resume"
							value="download.pdf"
							href="/resume.pdf"
							className={TAP_TARGET}
							download="Mohtashim-Ali-Frontend-Developer-Resume.pdf"
						/>
						<CodeLink
							name="email"
							value="mohtashima85@gmail.com"
							href="mailto:mohtashima85@gmail.com"
							className={TAP_TARGET}
						/>
						<p className="wrap-break-word text-theme-foreground">
							{"//"} you can also check it on my GitHub page
						</p>
						<CodeLink
							name="githubLink"
							value="https://github.com/MohtashimAli85"
							href="https://github.com/MohtashimAli85/portfolio"
							target="_blank"
							rel="noopener"
							className="leading-normal"
						/>
					</div>
				</div>
				<div className="hidden  xl:block w-full items-center justify-center py-6 xl:basis-1/2 xl:py-0 self-center relative">
					<TerminalTyping
						lines={[
							"$ status",
							"> Building [PromptPrivacy](https://promptprivacy.com/), an enterprise AI and data-governance platform @ Spark AI",
							"",
							"$ stack --core",
							"> React · Next.js · TypeScript · Tailwind CSS",
						]}
					/>
				</div>
			</div>
		</section>
	);
}
