import type { Metadata } from "next";
import { ContactForm } from "./components/contact-form";
import { Sidebar } from "./components/sidebar";

export const metadata: Metadata = {
	title: "Contact Me",
	description:
		"Get in touch with Mohtashim Ali, a Senior Frontend Developer and Platform Architect.",
};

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
