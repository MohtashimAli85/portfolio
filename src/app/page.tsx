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
		<p className="font-medium text-salmon">
			<span className="text-indigo-400">const </span>
			<span className="text-teal-400"> {name} </span>
			<span className="text-white">= </span>
			<span className="whitespace-nowrap text-theme-link-foreground">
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
		<section className="mx-auto flex h-full w-full max-w-360 items-center px-5 py-10 md:px-12 md:py-12 xl:px-20 xl:py-8">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD with "<" escaped
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<div className="grid w-full items-center gap-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] xl:gap-12 2xl:gap-24">
				<div className="relative z-0 flex w-full flex-col gap-10 md:gap-12 xl:gap-9">
					<Shadow color="primary" top={0} left={-15} className="md:hidden" />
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
						<h1 className="text-[clamp(2.25rem,1.2rem+3.2vw,4.25rem)] leading-tight text-theme-heading-foreground">
							Mohtashim Ali
						</h1>
						<h2 className="text-xl text-indigo-400 sm:text-2xl md:text-3xl md:text-secondary">
							{">  "}
							<Typing text="Lead Frontend Engineer" />
						</h2>
						<p className="text-sm text-theme-foreground md:text-base xl:text-sm 2xl:text-base">
							{"//"} Your Next Dev — 4+ years building production frontends
						</p>
					</div>
					<div className="space-y-4 text-xs sm:text-sm md:text-base xl:space-y-3">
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
							value="github.com/MohtashimAli85"
							href={githubUrl}
							target="_blank"
							rel="noopener"
							className="leading-normal"
						/>
					</div>
				</div>
				<div className="relative hidden min-w-0 items-center justify-center xl:flex">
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
