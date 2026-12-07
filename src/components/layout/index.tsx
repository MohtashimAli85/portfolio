import type { FC, ReactNode } from "react";
import Footer from "./Footer";
import Header from "./header";
import ScrollAdvance from "./scroll-advance";

interface Props {
	children: ReactNode;
}
const Layout: FC<Props> = ({ children }) => {
	return (
		<div className="relative border border-theme-stroke rounded-lg h-full flex flex-col justify-between bg-theme-background">
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary-background focus:px-4 focus:py-2 focus:text-primary-inverted"
			>
				Skip to content
			</a>
			<Header />
			<main
				id="main-content"
				tabIndex={-1}
				className="relative min-h-0 flex-1 overflow-auto bg-primary focus:outline-none"
			>
				{children}
			</main>
			<Footer />
			<ScrollAdvance />
		</div>
	);
};

export default Layout;
