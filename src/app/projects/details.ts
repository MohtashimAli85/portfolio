import type { ProjectDetail } from "./types";

export const projectDetails: ProjectDetail[] = [
	{
		slug: "promptprivacy",
		title: "PromptPrivacy — User Portal",
		kind: "work",
		tagline:
			"The user portal of an enterprise AI and data-governance platform.",
		summary:
			"PromptPrivacy lets organizations use AI across multiple model families on their own data, with privacy, compliance and visibility built in. I have been a frontend engineer on the user portal since August 2023, and lead its frontend architecture today. The code is private, so this page covers the product and my part in it.",
		role: "Lead Frontend Engineer (Senior Frontend Developer from Jul 2023, Team Lead from Aug 2024)",
		period: "Aug 2023 – Present",
		status: "In production",
		highlights: [
			"Rebuilt the chat module: branching conversation tree, artifacts, file and image prompts, a code editor in chat and a prompt studio.",
			"Built the Vector Vault and cognitive storage UI, from connectors and file management to retention policies.",
			"Led the stack upgrades from Next 13 to 16, React 18 to 19, TanStack Query v5 and the TypeScript 7 native compiler.",
			"Moved the codebase to a pnpm-workspaces monorepo with the user portal, admin portal and shared packages.",
			"Fixed 523 TypeScript errors, removed ignoreBuildErrors and added a pre-push typecheck gate.",
			"Set up Vitest, Playwright, React Doctor in CI, OpenTelemetry request tracing and bundle-size tooling.",
			"Shipped 2026 security and observability features: CTEM dashboards, vulnerability trends, data retention lifecycle and alerting rules.",
		],
		stack: [
			"Next.js 16",
			"React 19",
			"TypeScript 7",
			"TanStack Query",
			"Redux Toolkit",
			"nuqs",
			"React Hook Form",
			"Zod",
			"Tailwind CSS",
			"Radix UI",
			"Base UI",
			"next-intl",
			"tiptap",
			"CodeMirror",
			"d3",
			"Leaflet",
			"Mermaid",
			"Vitest",
			"Playwright",
			"OpenTelemetry",
			"pnpm workspaces",
			"Docker",
			"Google App Engine",
			"GitLab CI",
		],
		languages: ["next", "react", "typescript"],
		links: {
			live: "https://www.promptprivacy.com",
			console: "https://console.promptprivacy.com",
			docs: "https://docs.promptprivacy.com",
		},
		stats: [
			{ value: "2,753", label: "contributions in 2026" },
			{ value: "~200", label: "routes" },
			{ value: "~1,500", label: "commits" },
			{ value: "4", label: "locales" },
			{ value: "~530", label: "automated tests" },
			{ value: "3+", label: "years" },
		],
		sections: [
			{
				heading: "The product",
				paragraphs: [
					"The portal is where users work with the platform day to day. It is split into three areas, plus account, billing and marketplace screens.",
				],
				bullets: [
					"Cognitive Operating System: AI assistant chat with branching conversations, artifacts, voice, image generation and file prompts; Agent Studio and an agent marketplace; Vector Vault; agentic Cowork sessions; a memory center.",
					"Cognitive Storage Engine: data connectors, file management, backups, a data-privacy dashboard with classification, and data-retention policies, schedules and exceptions.",
					"Observability: CTEM executive and operational dashboards, vulnerabilities, detections, investigations, alerts, scans and discovery with network and world maps, plus asset and vendor risk management.",
					"Account: IAM, API keys, Stripe billing and the marketplace. The UI ships in English, Spanish, Italian and Japanese, with light and dark themes.",
				],
			},
			{
				heading: "My role",
				paragraphs: [
					"I joined the portal team as a frontend engineer in August 2023 at Spark AI, became Team Lead in August 2024 and now own the frontend architecture decisions as Lead Frontend Engineer. With about 1,500 commits I am the second-largest contributor to the codebase.",
				],
				bullets: [
					"Early foundations: Stripe payments and card UI, auth session handling, theming and mobile responsiveness.",
					"Chat and storage: the chat rebuild and the Vector Vault and cognitive storage interfaces.",
					"Platform: framework and tooling upgrades, the monorepo migration and the shared package layer.",
				],
			},
			{
				heading: "Engineering quality",
				bullets: [
					"Cleared 523 TypeScript errors and turned build-time type checking back on.",
					"Pre-push typecheck gate, Vitest unit tests and Playwright end-to-end tests.",
					"React Doctor in CI, lazy-loaded analytics and tooling to measure bundle size.",
					"Distributed request tracing with OpenTelemetry.",
				],
			},
		],
		ogImage: {
			src: "/projects/promptprivacy/og.jpg",
			alt: "PromptPrivacy CTEM executive dashboard showing vulnerability severity, CVE status and a trend chart",
			width: 1200,
			height: 630,
		},
		images: [
			{
				src: "/projects/promptprivacy/ctem-executive-dashboard.webp",
				alt: "PromptPrivacy CTEM executive dashboard showing vulnerability severity, CVE status and a trend chart",
				width: 1600,
				height: 1000,
				caption:
					"CTEM executive dashboard: vulnerability severity, CVE status and trend",
			},
			{
				src: "/projects/promptprivacy/agent-studio.webp",
				alt: "PromptPrivacy Agent Studio showing a marketplace of AI agents grouped by category",
				width: 1920,
				height: 911,
				caption: "Agent Studio: agent marketplace grouped by category",
			},
			{
				src: "/projects/promptprivacy/data-classification.webp",
				alt: "PromptPrivacy Cognitive Storage page showing data classification progress and an ontology breakdown",
				width: 1895,
				height: 1387,
				caption:
					"Cognitive Storage: data classification progress and ontology breakdown",
			},
			{
				src: "/projects/promptprivacy/scans-discovery.webp",
				alt: "PromptPrivacy Scans and Discovery page showing findings by risk level and asset discovery",
				width: 1600,
				height: 1000,
				caption: "Scans & Discovery: findings by risk and asset discovery",
			},
		],
	},
	{
		slug: "solar-hub",
		title: "Solar Hub",
		kind: "personal",
		tagline:
			"A cross-platform app that watches my home solar setup and uses AI to decide when to run on battery.",
		summary:
			"Solar Hub shows what the inverter and battery are doing right now, and uses AI to decide when the house should run on battery and when it should be in solar mode. It is built with Tauri 2, Rust and React 19, runs on macOS, Windows and Linux, and has an Android app that pairs with the desktop or works on its own. It runs against my own hardware.",
		role: "Designer and developer",
		period: "Sep 2026 – Present",
		status: "Active, dev builds for Windows, Linux and Android",
		highlights: [
			"Groq and Gemini models, with fallback across models, run a night agent and a day agent that decide battery or solar mode within hard limits, and log every decision with the reason.",
			"Desktop app for macOS, Windows and Linux, plus an Android app that pairs over the LAN or runs fully on its own with a setup wizard.",
			"Two inverter clouds: Solar of Things, which finds the inverter from the login, and read-only WatchPower inverters with their own dashboard, sun curve, grid units and bills.",
			"Reads the battery straight from its JBD BMS over Bluetooth: cell voltages, temperatures and protection flags, and estimates through BMS dropouts.",
			"Plans the water motor, geyser and scooter on spare solar, and switches the geyser through an ESP32 Wi-Fi remote.",
			"Units, readings, balance and bills for any number of meters, plus an hourly household load profile learned from 40 days of recordings.",
			"GitHub Actions build the Windows installer, Linux packages and a signed Android APK, and publish them to a rolling dev-build release.",
		],
		stack: [
			"Tauri 2",
			"Rust",
			"React 19",
			"TypeScript",
			"Vite",
			"Tailwind CSS",
			"TanStack Query",
			"Recharts",
			"Node.js",
			"Android",
			"ESP32",
			"Groq",
			"Gemini",
			"GitHub Actions",
		],
		links: {
			github: "https://github.com/MohtashimAli85/solar-hub",
			download:
				"https://github.com/MohtashimAli85/solar-hub/releases/tag/dev-build",
		},
		stats: [
			{ value: "4", label: "platforms" },
			{ value: "2", label: "inverter clouds" },
			{ value: "2", label: "AI providers" },
		],
		sections: [
			{
				heading: "What it does",
				paragraphs: [
					"The app has tabs for the dashboard, battery health, inverter detail, automation, devices and settings. The Rust side talks to the inverter clouds and the BMS, and a small Node agent handles the AI calls. Notifications cover grid off and back, low battery, high discharge, temperature and BMS protection.",
				],
			},
			{
				heading: "How the automation decides",
				bullets: [
					"In the evening it can start the battery early.",
					"At night it works to a battery budget rather than a yes or no.",
					"During the day it keeps the default output source unless there is no sun.",
					"Each call tries a chain of Groq and Gemini models in order and falls back when one is busy.",
					"Dry run is on by default, so it first says what it would do before it switches anything.",
				],
			},
			{
				heading: "Known limitations",
				bullets: [
					"The macOS build is self-signed.",
					"Automation runs on the desktop app, not on the Android app alone.",
					"The automation cannot run on WatchPower inverters, which are read-only.",
					"Data and outage detection only happen while the app is running.",
				],
			},
		],
	},
	{
		slug: "personal-finance",
		title: "Personal Finance",
		kind: "personal",
		tagline:
			"A local-first envelope budgeting app with an encrypted database on your own device.",
		summary:
			"Personal Finance works like Actual Budget: give every bit of income a job and carry leftovers forward. There is no account, no cloud sync and no server. It started as an Electron app and now ships as a Tauri app for desktop and Android.",
		role: "Designer and developer",
		period: "Feb 2026 – Present",
		status: "Released",
		highlights: [
			"Envelope budgeting with rollover, and overspending carried into next month.",
			"Encrypted SQLite database; its key and your API keys live in the OS keychain.",
			"Imports bank alert emails from Gmail into a review queue, so nothing touches the budget until you accept it.",
			"AI coach that chats about your own budget and proposes changes that apply only after you confirm them.",
			'Quick add: type "3000 fast food" and an on-device model or your own AI key picks the category.',
			"Import from Actual Budget and CSV, plus backup and restore.",
			"Builds for macOS, Windows, Linux and Android.",
		],
		stack: [
			"Tauri 2",
			"Next.js 16",
			"React",
			"TypeScript",
			"SQLite",
			"SQLCipher",
			"Drizzle ORM",
			"Vitest",
			"Biome",
		],
		links: {
			github: "https://github.com/MohtashimAli85/personal-finance",
			download:
				"https://github.com/MohtashimAli85/personal-finance/releases/latest",
		},
		stats: [
			{ value: "4", label: "platforms" },
			{ value: "Encrypted", label: "SQLite storage" },
		],
		sections: [
			{
				heading: "Local-first by design",
				paragraphs: [
					"Your data stays in a SQLCipher-encrypted file in the app's data folder. Money is stored as integer cents and dates as plain calendar dates, so balances do not drift.",
				],
			},
			{
				heading: "Features",
				bullets: [
					"Dashboard with net worth, cash flow, spending by group and overspent categories.",
					"Accounts, transactions and savings goals backed by budget categories.",
					"Privacy mode that blurs amounts when someone is looking over your shoulder.",
				],
			},
			{
				heading: "From Electron to Tauri",
				paragraphs: [
					"Versions up to 0.2.9 were an Electron app with a plain SQLite file. The Tauri version adds encryption and Android, and Settings can import the old database.",
				],
			},
		],
	},
	{
		slug: "automojo",
		title: "AutoMojo",
		kind: "client",
		tagline:
			"A management system for car dealerships and garages: estimates, inventory and orders.",
		summary:
			"AutoMojo is the frontend of a dealership management system built on the Next.js 14 App Router. It has separate admin and user areas, data-heavy tables and forms, and PDF output.",
		role: "Frontend developer",
		period: "Oct 2024 – Jan 2025",
		status: "Live demo",
		highlights: [
			"Role-based admin and user areas built with Next.js parallel routes.",
			"Inventory modules for categories, labor, parts and vendors.",
			"Lists for customers, fleet, vehicles and payment terms.",
			"Estimate and order flows, with a dashboard and a labor-rate setting.",
			"Data tables with TanStack Table and server state in TanStack Query.",
			"Forms validated with React Hook Form and Zod, and PDF output with jsPDF.",
		],
		stack: [
			"Next.js 14",
			"TypeScript",
			"Tailwind CSS",
			"shadcn/ui",
			"Radix UI",
			"TanStack Query",
			"TanStack Table",
			"Redux Toolkit",
			"React Hook Form",
			"Zod",
			"jsPDF",
		],
		links: {
			github: "https://github.com/MohtashimAli85/automojo",
			live: "https://automojo.vercel.app",
		},
		sections: [
			{
				heading: "Structure",
				paragraphs: [
					"Each feature module follows the same layout: a route page, a data table definition, feature components and hooks for data operations. Authentication has its own login and forgot-password routes.",
				],
			},
		],
	},
	{
		slug: "portfolio",
		title: "Portfolio",
		kind: "personal",
		tagline: "This site: a portfolio styled like a code editor.",
		summary:
			"The portfolio uses a VS Code-inspired interface, with file-style names and comment-style labels. It is built on Next.js 16 and React 19 with the React Compiler, and its project data is refreshed from GitHub by a script.",
		role: "Designer and developer",
		period: "2022 – Present",
		status: "Live",
		highlights: [
			"Next.js 16 App Router with typed routes and the React Compiler.",
			"Tailwind CSS v4 with a small set of reusable UI primitives.",
			"Contact form handled by a server action that sends mail with nodemailer.",
			"Repository data fetched from GitHub by a script and merged with hand-written project details.",
			"Statically generated project detail pages.",
		],
		stack: [
			"Next.js 16",
			"React 19",
			"React Compiler",
			"TypeScript",
			"Tailwind CSS v4",
			"nodemailer",
			"Biome",
		],
		links: {
			github: "https://github.com/MohtashimAli85/portfolio",
			live: "https://mohtashim-ali.netlify.app",
		},
	},
];

export const projectSlugs = projectDetails.map((detail) => detail.slug);

export function getProjectDetail(slug: string) {
	return projectDetails.find((detail) => detail.slug === slug);
}
