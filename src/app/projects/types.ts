export type ProjectStage = "html-css" | "javascript" | "react" | "next";

export type Project = {
	id: number;
	name: string;
	url: string;
	language?: string[];
	dependency?: string[];
	featured?: boolean;
	stage?: ProjectStage;
};

export type ProjectKind = "work" | "personal" | "client";

export type ProjectLinks = {
	github?: string;
	live?: string;
	console?: string;
	download?: string;
	docs?: string;
};

export type ProjectStat = {
	label: string;
	value: string;
};

export type ProjectSection = {
	heading: string;
	paragraphs?: string[];
	bullets?: string[];
};

export type ProjectImage = {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption?: string;
};

export type ProjectDetail = {
	slug: string;
	title: string;
	kind: ProjectKind;
	tagline: string;
	summary: string;
	role: string;
	period: string;
	status: string;
	highlights: string[];
	stack: string[];
	links: ProjectLinks;
	languages?: string[];
	stats?: ProjectStat[];
	sections?: ProjectSection[];
	images?: ProjectImage[];
	ogImage?: ProjectImage;
};

export type FeaturedProject = {
	id: number;
	detail: ProjectDetail;
	repo?: Project;
};
