import type { ReactNode } from "react";
import { TabList } from "@/components/ui/tabs";
import type { ProfileCategories } from "@/lib/portfolio";

import { Sidebar } from "./components/sidebar";

const CategoryLayout = async ({
	children,
	params,
}: {
	children: ReactNode;
	params: Promise<{ category: string }>;
}) => {
	const { category } = await params;

	return (
		<div className="min-w-0 flex-1 md:flex md:min-h-0 md:overflow-hidden">
			<Sidebar category={category as ProfileCategories} />
			<div className="flex min-w-0 flex-1 flex-col md:min-h-0">
				<TabList />
				<div className="relative px-4 py-3 md:min-h-0 md:flex-1 md:overflow-y-auto md:px-10">
					{children}
				</div>
			</div>
		</div>
	);
};

export default CategoryLayout;
