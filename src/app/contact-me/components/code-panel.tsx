import type { ReactNode } from "react";

interface CodePanelProps {
	name: string;
	email: string;
	message: string;
}

const clean = (value: string, max: number) => {
	const flat = value.replace(/\s+/g, " ").trim();
	if (!flat) return "...";
	const clipped = flat.length > max ? `${flat.slice(0, max)}…` : flat;
	return clipped.replace(/"/g, '\\"');
};

const Kw = ({ children }: { children: ReactNode }) => (
	<span className="text-indigo-400">{children}</span>
);
const Id = ({ children }: { children: ReactNode }) => (
	<span className="text-teal-400">{children}</span>
);
const Str = ({ children }: { children: ReactNode }) => (
	<span className="text-theme-link-foreground">{children}</span>
);

export const CodePanel = ({ name, email, message }: CodePanelProps) => {
	const lines: ReactNode[] = [
		<>
			<Kw>const</Kw> <Id>button</Id> = <Id>document</Id>.querySelector(
			<Str>&apos;#sendBtn&apos;</Str>);
		</>,
		"",
		<>
			<Kw>const</Kw> <Id>message</Id> = {"{"}
		</>,
		<>
			{"  "}
			<Id>name</Id>: <Str>&quot;{clean(name, 60)}&quot;</Str>,
		</>,
		<>
			{"  "}
			<Id>email</Id>: <Str>&quot;{clean(email, 80)}&quot;</Str>,
		</>,
		<>
			{"  "}
			<Id>message</Id>: <Str>&quot;{clean(message, 140)}&quot;</Str>,
		</>,
		"}",
		"",
		<>
			<Id>button</Id>.addEventListener(<Str>&apos;click&apos;</Str>, () =&gt;{" "}
			{"{"}
		</>,
		<>
			{"  "}
			<Id>form</Id>.send(<Id>message</Id>);
		</>,
		"})",
	];

	return (
		<div
			aria-hidden="true"
			data-slot="code-snippet"
			className="w-full min-w-0 max-w-xl self-start rounded-md border border-theme-stroke bg-theme-background py-4 font-mono text-xs leading-6 text-theme-foreground xl:sticky xl:top-0"
		>
			{lines.map((line, index) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static line order
				<div key={index} className="flex">
					<span className="w-10 shrink-0 select-none pr-4 text-right text-theme-foreground/40">
						{index + 1}
					</span>
					<span className="min-w-0 flex-1 whitespace-pre-wrap break-words pr-4">
						{line || " "}
					</span>
				</div>
			))}
		</div>
	);
};
