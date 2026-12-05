"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeSnippet } from "@/components/ui/code-snippet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/tailwind.util";
import { type ContactFormState, sendContactMessage } from "../actions";

const initialState: ContactFormState = { status: "idle", message: "" };

const buildSnippet = (name: string, email: string, message: string) => {
	const quote = (value: string) => JSON.stringify(value || "...");

	return [
		"const button = document.querySelector('#sendBtn');",
		"",
		"const message = {",
		`  name: ${quote(name)},`,
		`  email: ${quote(email)},`,
		`  message: ${quote(message)},`,
		"}",
		"",
		"button.addEventListener('click', () => {",
		"  form.send(message);",
		"})",
	].join("\n");
};

export const ContactForm = () => {
	const [state, formAction, pending] = useActionState(
		sendContactMessage,
		initialState,
	);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");

	return (
		<div className="flex flex-col gap-10 xl:flex-row xl:gap-16">
			<form action={formAction} className="w-full max-w-lg space-y-6">
				<div className="space-y-2">
					<Label htmlFor="name">_name:</Label>
					<Input
						id="name"
						name="name"
						required
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Jonathan Davis"
					/>
				</div>
				<div className="space-y-2">
					<Label htmlFor="email">_email:</Label>
					<Input
						id="email"
						name="email"
						type="email"
						required
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="jonathan-davis@gmail.com"
					/>
				</div>
				<div className="space-y-2">
					<Label htmlFor="message">_message</Label>
					<Textarea
						id="message"
						name="message"
						rows={6}
						required
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						placeholder="Hey! Just checked your website and it looks awesome!"
					/>
				</div>

				{state.status !== "idle" && (
					<p
						role="status"
						className={cn(
							"text-sm",
							state.status === "success"
								? "text-semantic-success-background"
								: "text-semantic-error-background",
						)}
					>
						{state.message}
					</p>
				)}

				<Button type="submit" disabled={pending}>
					{pending ? "sending..." : "submit-message"}
				</Button>
			</form>

			<CodeSnippet
				code={buildSnippet(name, email, message)}
				className="hidden w-full max-w-xl xl:block"
			/>
		</div>
	);
};
