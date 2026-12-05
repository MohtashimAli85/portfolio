import { RiExternalLinkLine, RiMailFill, RiPhoneFill } from "@remixicon/react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface ContactItem {
	label: string;
	href: string;
	icon: typeof RiMailFill;
}

const contacts: ContactItem[] = [
	{
		label: "mohtashima85@gmail.com",
		href: "mailto:mohtashima85@gmail.com",
		icon: RiMailFill,
	},
	{
		label: "+92 347 4692536",
		href: "tel:+923474692536",
		icon: RiPhoneFill,
	},
];

const socials: { label: string; href: string }[] = [
	{ label: "GitHub", href: "https://github.com/mohtashimali85" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/mohtashim-ali85/" },
];

export const Sidebar = () => {
	return (
		<>
			<h1 className="p-6 md:sr-only">_contact-me</h1>
			<div className="border-r md:w-80 md:h-full border-theme-stroke shrink-0">
				<Collapsible defaultOpen>
					<CollapsibleTrigger>contacts</CollapsibleTrigger>
					<CollapsibleContent className="space-y-1 p-3">
						{contacts.map((contact) => (
							<a
								key={contact.href}
								href={contact.href}
								className="flex items-center gap-2.5 p-3 text-theme-foreground transition-colors hover:text-theme-heading-foreground"
							>
								<contact.icon className="size-5 shrink-0 text-slate-500" />
								<span className="truncate">{contact.label}</span>
							</a>
						))}
					</CollapsibleContent>
				</Collapsible>
				<Collapsible defaultOpen>
					<CollapsibleTrigger>find-me-also-in</CollapsibleTrigger>
					<CollapsibleContent className="space-y-1 p-3">
						{socials.map((social) => (
							<a
								key={social.href}
								href={social.href}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2.5 p-3 text-theme-foreground transition-colors hover:text-theme-heading-foreground"
							>
								<RiExternalLinkLine className="size-4 shrink-0 text-slate-500" />
								<span>{social.label}</span>
							</a>
						))}
					</CollapsibleContent>
				</Collapsible>
			</div>
		</>
	);
};
