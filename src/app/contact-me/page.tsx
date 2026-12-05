import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./components/contact-form";
import { Sidebar } from "./components/sidebar";

export const metadata: Metadata = pageMetadata({
	title: "Contact Me",
	description:
		"Get in touch with Mohtashim Ali, a Frontend Developer and Platform Architect.",
	path: "/contact-me",
});

const ContactMe = () => {
	return (
		<div className="md:flex min-w-0 md:overflow-hidden h-full">
			<Sidebar />
			<div className="flex-1 min-w-0 overflow-auto p-6 md:p-10">
				<ContactForm />
			</div>
		</div>
	);
};

export default ContactMe;
