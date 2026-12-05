import Link from "next/link";
import Navbar from "./navbar";
import ContactMe from "./navbar/contact-me";

const Header = () => {
	return (
		<header className=" h-14   border-b border-theme-stroke flex items-center justify-between lg:justify-normal">
			<Link
				href="/"
				className="text-theme-foreground transition-colors hover:text-theme-heading-foreground md:basis-80 h-full leading-13.75 pl-5.5 relative z-20 md:border-r md:border-theme-stroke focus-visible:outline-offset-[-2px]"
			>
				mohtashim-ali
			</Link>
			<Navbar />
			<ContactMe />
		</header>
	);
};

export default Header;
