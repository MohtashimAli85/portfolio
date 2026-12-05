import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { excerpt, pageMetadata } from "@/lib/seo";
import {
	KindBadge,
	ProjectActions,
	StackChips,
} from "../components/project-actions";
import { COPY, FOCUS_RING, formatProjectName } from "../constants";
import { getProjectDetail, projectSlugs } from "../details";

type Props = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
	return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const detail = getProjectDetail(slug);
	if (!detail) return {};

	const cover = detail.ogImage ?? detail.images?.[0];

	return pageMetadata({
		title: detail.title,
		description: excerpt(`${detail.tagline} ${detail.summary}`),
		path: `/projects/${slug}`,
		images: [
			cover
				? {
						url: cover.src,
						width: cover.width,
						height: cover.height,
						alt: cover.alt,
					}
				: {
						url: `/projects/${slug}/opengraph-image`,
						width: 1200,
						height: 630,
						alt: detail.title,
					},
		],
	});
}

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
	<h2 className="mb-4 font-mono text-sm text-indigo-400">
		{"//"} {children}
	</h2>
);

const Bullets = ({ items }: { items: string[] }) => (
	<ul className="space-y-2 text-theme-foreground">
		{items.map((item) => (
			<li key={item} className="flex gap-3">
				<span aria-hidden="true" className="text-indigo-400">
					›
				</span>
				<span className="min-w-0">{item}</span>
			</li>
		))}
	</ul>
);

export default async function Page({ params }: Props) {
	const { slug } = await params;
	const detail = getProjectDetail(slug);
	if (!detail) notFound();

	const meta = [
		{ label: "role", value: detail.role },
		{ label: "period", value: detail.period },
		{ label: "status", value: detail.status },
	];

	return (
		<article className="mx-auto w-full min-w-0 max-w-4xl space-y-10 p-6 md:p-10">
			<Link
				href="/projects"
				className={`inline-flex min-h-10 items-center gap-2 font-mono text-sm text-theme-link-foreground transition-colors hover:text-theme-link-hover-foreground ${FOCUS_RING}`}
			>
				<span aria-hidden="true">←</span>
				<span>
					<span className="sr-only">Back to </span>
					{COPY.backToProjects}
				</span>
			</Link>

			<header className="space-y-6">
				<div className="space-y-3">
					<div className="flex flex-wrap items-center gap-3">
						<p className="font-mono text-sm text-theme-foreground">
							{formatProjectName(detail.slug, true)}
						</p>
						<KindBadge kind={detail.kind} />
					</div>
					<h1 className="text-2xl font-medium wrap-break-word text-theme-heading-foreground md:text-3xl">
						{detail.title}
					</h1>
					<p className="text-lg text-theme-foreground">{detail.tagline}</p>
				</div>
				<dl className="grid grid-cols-1 gap-4 border-y border-theme-stroke py-4 sm:grid-cols-3">
					{meta.map(({ label, value }) => (
						<div key={label} className="min-w-0 space-y-1">
							<dt className="font-mono text-xs text-indigo-400">{label}</dt>
							<dd className="text-sm wrap-break-word text-theme-heading-foreground">
								{value}
							</dd>
						</div>
					))}
				</dl>
				<p className="text-theme-foreground">{detail.summary}</p>
				<ProjectActions detail={detail} variant="page" />
			</header>

			{detail.stats && detail.stats.length > 0 && (
				<section aria-label="Key numbers">
					<dl className="flex flex-wrap gap-px overflow-hidden rounded-xl bg-theme-stroke ring-1 ring-theme-stroke">
						{detail.stats.map(({ label, value }) => (
							<div
								key={label}
								className="min-w-0 grow basis-36 space-y-1 bg-theme-background p-4 sm:basis-40 lg:basis-48"
							>
								<dd className="text-xl font-medium wrap-break-word text-theme-heading-foreground">
									{value}
								</dd>
								<dt className="font-mono text-xs text-theme-foreground">
									{label}
								</dt>
							</div>
						))}
					</dl>
				</section>
			)}

			<section>
				<SectionHeading>{COPY.highlights}</SectionHeading>
				<Bullets items={detail.highlights} />
			</section>

			{detail.sections?.map((section) => (
				<section key={section.heading}>
					<SectionHeading>{section.heading}</SectionHeading>
					<div className="space-y-4">
						{section.paragraphs?.map((paragraph) => (
							<p key={paragraph} className="text-theme-foreground">
								{paragraph}
							</p>
						))}
						{section.bullets && <Bullets items={section.bullets} />}
					</div>
				</section>
			))}

			<section>
				<SectionHeading>{COPY.stack}</SectionHeading>
				<StackChips items={detail.stack} />
			</section>

			{detail.images && detail.images.length > 0 && (
				<section>
					<SectionHeading>{COPY.gallery}</SectionHeading>
					<ul className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
						{detail.images.map((image) => (
							<li key={image.src} className="min-w-0">
								<figure className="space-y-2">
									<Image
										src={image.src}
										alt={image.alt}
										width={image.width}
										height={image.height}
										sizes="(max-width: 768px) 100vw, 50vw"
										className="h-auto w-full rounded-xl ring-1 ring-theme-stroke"
									/>
									{image.caption && (
										<figcaption className="text-sm text-theme-foreground">
											{image.caption}
										</figcaption>
									)}
								</figure>
							</li>
						))}
					</ul>
				</section>
			)}
		</article>
	);
}
