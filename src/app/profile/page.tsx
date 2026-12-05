import type { Metadata } from "next";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: "About Me",
	description:
		"About Mohtashim Ali: professional experience and skills, personal background, education and hobbies.",
	path: "/profile",
});

const AboutPage = () => {
	return <KeyboardShortcuts />;
};
export default AboutPage;
