import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./components/contact-form";
import { Sidebar } from "./components/sidebar";

export const metadata: Metadata = pageMetadata({
	title: "Contact Me",
	description: "Get in touch with Mohtashim Ali, a Lead Frontend Engineer.",
	path: "/contact-me",
});

const ContactMe = () => {
	return (
		<div className="min-w-0 md:flex md:h-full md:min-h-0 md:overflow-hidden">
			<Sidebar />
			<div className="relative min-w-0 flex-1 p-6 md:overflow-y-auto md:p-10">
				<ContactForm />
			</div>
		</div>
	);
};

export default ContactMe;
