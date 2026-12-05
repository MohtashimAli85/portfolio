"use server";

import nodemailer from "nodemailer";

export type ContactField = "name" | "email" | "message";

export interface ContactFormState {
	status: "idle" | "success" | "error";
	message: string;
	invalid?: ContactField[];
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

export async function sendContactMessage(
	_prevState: ContactFormState,
	formData: FormData,
): Promise<ContactFormState> {
	const name = String(formData.get("name") ?? "").trim();
	const email = String(formData.get("email") ?? "").trim();
	const message = String(formData.get("message") ?? "").trim();

	const missing = (
		[
			["name", name],
			["email", email],
			["message", message],
		] as const
	)
		.filter(([, value]) => !value)
		.map(([field]) => field);

	if (missing.length > 0) {
		return {
			status: "error",
			message: "Please fill in every field.",
			invalid: missing,
		};
	}

	if (!EMAIL_PATTERN.test(email)) {
		return {
			status: "error",
			message: "That email address doesn't look right.",
			invalid: ["email"],
		};
	}

	const user = process.env.GMAIL_USER;
	const pass = process.env.GMAIL_APP_PASSWORD;

	if (!user || !pass) {
		console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars.");
		return {
			status: "error",
			message: "Message couldn't be sent right now — try again later.",
		};
	}

	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: { user, pass },
	});

	try {
		await transporter.sendMail({
			from: `"${name}" <${user}>`,
			replyTo: email,
			to: user,
			subject: `New message from ${name}`,
			text: message,
			html: `<p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
		});
	} catch (error) {
		console.error("Failed to send contact message", error);
		return {
			status: "error",
			message: "Something went wrong sending your message. Try again shortly.",
		};
	}

	return {
		status: "success",
		message: "Message sent — I'll get back to you soon.",
	};
}
