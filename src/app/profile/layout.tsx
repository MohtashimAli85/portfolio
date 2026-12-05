import { TabProvider } from "@/components/ui/tabs";
import { Sidebar } from "./components/sidebar";

const AboutMeLayout = async ({ children }: { children: React.ReactNode }) => {
	return (
		<TabProvider>
			<div className="flex md:h-full md:min-h-0">
				<Sidebar />
				{children}
			</div>
		</TabProvider>
	);
};

export default AboutMeLayout;
