"use client";

import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/tailwind.util";
import {
	type ContactField,
	type ContactFormState,
	sendContactMessage,
} from "../actions";
import { CodePanel } from "./code-panel";

const initialState: ContactFormState = { status: "idle", message: "" };
const STATUS_ID = "contact-form-status";

export const ContactForm = () => {
	const [state, formAction, pending] = useActionState(
		sendContactMessage,
		initialState,
	);
	useEffect(() => {
		if (state.status === "success") {
			window.umami?.track("contact-submit");
		}
	}, [state]);

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");

	const fieldA11y = (field: ContactField) => {
		const invalid = state.invalid?.includes(field) ?? false;
		return {
			"aria-invalid": invalid || undefined,
			"aria-describedby": invalid ? STATUS_ID : undefined,
		};
	};

	return (
		<div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:gap-16">
			<form action={formAction} className="w-full max-w-lg space-y-6">
				<div className="space-y-2">
					<Label htmlFor="name">_name:</Label>
					<Input
						id="name"
						name="name"
						required
						autoComplete="name"
						{...fieldA11y("name")}
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder="Jane Doe"
					/>
				</div>
				<div className="space-y-2">
					<Label htmlFor="email">_email:</Label>
					<Input
						id="email"
						name="email"
						type="email"
						required
						autoComplete="email"
						{...fieldA11y("email")}
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="jane@company.com"
					/>
				</div>
				<div className="space-y-2">
					<Label htmlFor="message">_message:</Label>
					<Textarea
						id="message"
						name="message"
						rows={6}
						required
						{...fieldA11y("message")}
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						placeholder="Hi Mohtashim, we're hiring a frontend lead and would love to chat…"
					/>
				</div>

				<div className="flex flex-wrap items-center gap-x-4 gap-y-3">
					<Button type="submit" disabled={pending} aria-busy={pending}>
						{pending ? "sending..." : "submit-message"}
					</Button>
					<p
						id={STATUS_ID}
						role="status"
						aria-live="polite"
						className={cn(
							"text-sm",
							state.status === "success"
								? "text-semantic-success-background"
								: "text-semantic-error-background",
						)}
					>
						{state.message}
					</p>
				</div>
			</form>

			<CodePanel name={name} email={email} message={message} />
		</div>
	);
};
