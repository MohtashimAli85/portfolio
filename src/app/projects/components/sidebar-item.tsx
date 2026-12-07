"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import Checkbox from "@/components/ui/checkbox";
import { PendingDot } from "@/components/ui/link-pending";
import { cn } from "@/lib/tailwind.util";
import { formatProjectCount } from "../constants";
import { parseSkills } from "../utils";
import { iconsMap, type SkillItem } from "./sidebar";

const SkillOption = ({
	skill,
	count,
	checked,
	pending = false,
	onChange,
}: {
	skill: SkillItem;
	count: number;
	checked: boolean;
	pending?: boolean;
	onChange?: () => void;
}) => (
	<label
		htmlFor={skill.value}
		className="relative flex min-h-10 cursor-pointer select-none items-center gap-2.5 rounded border border-theme-stroke px-3 py-2 md:min-h-0 md:rounded-none md:border-0 md:p-3"
	>
		<Checkbox
			id={skill.value}
			checked={checked}
			onChange={onChange}
			aria-label={`${skill.label}, ${formatProjectCount(count)}`}
		/>
		<span
			className={cn(
				"[&>svg]:size-6 flex items-center gap-2 [&>svg]:text-slate-500",
				count === 0 && "opacity-50",
			)}
		>
			{iconsMap[skill.value]}
			{skill.label}
		</span>
		<span
			aria-hidden="true"
			className={cn(
				"ml-auto pr-5 font-mono text-xs tabular-nums text-theme-foreground",
				count === 0 && "opacity-50",
			)}
		>
			{count}
		</span>
		{pending && <PendingDot className="right-3 top-1/2 -translate-y-1/2" />}
	</label>
);

export const SidebarItemFallback = ({
	skill,
	count,
}: {
	skill: SkillItem;
	count: number;
}) => <SkillOption skill={skill} count={count} checked={false} />;

const SidebarItem = ({ skill, count }: { skill: SkillItem; count: number }) => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [pending, startTransition] = useTransition();
	const selected = parseSkills(searchParams.getAll("skills"));
	const isActive = selected.includes(skill.value);
	const [checked, setChecked] = useOptimistic(isActive);
	const handleCheckboxChange = () => {
		const next = isActive
			? selected.filter((value) => value !== skill.value)
			: [...selected, skill.value];
		const params = new URLSearchParams(searchParams.toString());
		params.delete("skills");
		for (const value of next) {
			params.append("skills", value);
		}
		const query = params.toString();
		startTransition(() => {
			setChecked(!isActive);
			router.push(query ? `/projects?${query}` : "/projects", {
				scroll: false,
			});
		});
	};
	return (
		<SkillOption
			skill={skill}
			count={count}
			checked={checked}
			pending={pending}
			onChange={handleCheckboxChange}
		/>
	);
};

export default SidebarItem;
