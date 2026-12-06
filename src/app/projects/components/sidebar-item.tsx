"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import Checkbox from "@/components/ui/checkbox";
import { PendingDot } from "@/components/ui/link-pending";
import { iconsMap, type SkillItem } from "./sidebar";

const SkillOption = ({
	skill,
	isActive,
	pending = false,
	onChange,
}: {
	skill: SkillItem;
	isActive: boolean;
	pending?: boolean;
	onChange?: () => void;
}) => (
	<label
		htmlFor={skill.value}
		key={skill.value}
		className="relative flex min-h-10 cursor-pointer select-none items-center gap-2.5 rounded border border-theme-stroke px-3 py-2 md:min-h-0 md:rounded-none md:border-0 md:p-3"
	>
		<Checkbox id={skill.value} defaultChecked={isActive} onChange={onChange} />
		<span className="[&>svg]:size-6 flex items-center gap-2 [&>svg]:text-slate-500">
			{iconsMap[skill.value]}
			{skill.label}
		</span>
		{pending && <PendingDot className="right-3 top-1/2 -translate-y-1/2" />}
	</label>
);

export const SidebarItemFallback = ({ skill }: { skill: SkillItem }) => (
	<SkillOption skill={skill} isActive={false} />
);

const SidebarItem = ({ skill }: { skill: SkillItem }) => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [pending, startTransition] = useTransition();
	const skills = searchParams.get("skills");
	const isActive = Boolean(skills?.includes(skill.value));
	const handleCheckboxChange = () => {
		const params = new URLSearchParams(searchParams.get("skills") || "");
		if (isActive) {
			params.delete(skill.value);
		} else {
			params.append(skill.value, "");
		}
		const skills = params.toString();
		startTransition(() => {
			router.push(skills ? `/projects?skills=${skills}` : "/projects");
		});
	};
	return (
		<SkillOption
			skill={skill}
			isActive={isActive}
			pending={pending}
			onChange={handleCheckboxChange}
		/>
	);
};

export default SidebarItem;
