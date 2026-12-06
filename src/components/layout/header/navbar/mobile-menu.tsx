"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Item from "./nav-item";
import navbarRoutes from "./routes";

const MENU_ID = "mobile-menu";

const MobileMenu = () => {
	const [open, setOpen] = useState(false);
	const pathname = usePathname();
	const [prevPathname, setPrevPathname] = useState(pathname);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const menuRef = useRef<HTMLUListElement>(null);

	if (pathname !== prevPathname) {
		setPrevPathname(pathname);
		setOpen(false);
	}

	useEffect(() => {
		if (!open) return;

		menuRef.current?.querySelector("a")?.focus();

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				setOpen(false);
				buttonRef.current?.focus();
				return;
			}
			if (e.key !== "Tab") return;

			const focusables: HTMLElement[] = Array.from(
				menuRef.current?.querySelectorAll("a") ?? [],
			);
			if (buttonRef.current) focusables.unshift(buttonRef.current);
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			const active = document.activeElement;

			if (e.shiftKey && active === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && active === last) {
				e.preventDefault();
				first.focus();
			}
		};

		const desktop = window.matchMedia("(min-width: 1024px)");
		const handleDesktop = (e: MediaQueryListEvent) => {
			if (e.matches) setOpen(false);
		};

		document.addEventListener("keydown", handleKeyDown);
		desktop.addEventListener("change", handleDesktop);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			desktop.removeEventListener("change", handleDesktop);
		};
	}, [open]);

	const bar =
		"absolute left-0 h-0.5 w-full rounded-full bg-current transition-[translate,rotate,opacity] duration-200 ease-out";

	return (
		<>
			<Button
				ref={buttonRef}
				type="button"
				variant="ghost"
				aria-label={open ? "Close menu" : "Open menu"}
				aria-expanded={open}
				aria-controls={MENU_ID}
				className="px-4.5 relative z-20 lg:hidden h-full text-theme-foreground aria-expanded:text-primary-background"
				onClick={() => setOpen((v) => !v)}
			>
				<span aria-hidden="true" className="relative block h-4 w-4.5">
					<span
						className={`${bar} top-0 ${open ? "translate-y-[7px] rotate-45" : ""}`}
					/>
					<span className={`${bar} top-[7px] ${open ? "opacity-0" : ""}`} />
					<span
						className={`${bar} top-3.5 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
					/>
				</span>
			</Button>
			<ul
				id={MENU_ID}
				ref={menuRef}
				inert={!open}
				className={`absolute inset-x-0 top-14 bottom-12.5 z-10 overflow-y-auto bg-theme-background duration-200 ease-out lg:hidden ${
					open
						? "visible translate-y-0 opacity-100 transition-[opacity,translate]"
						: "invisible -translate-y-2 opacity-0 transition-[opacity,translate,visibility]"
				}`}
			>
				{navbarRoutes.map((route) => (
					<li key={route.href} className="border-b border-theme-stroke">
						<Item route={route} onClick={() => setOpen(false)} isMobile />
					</li>
				))}
			</ul>
		</>
	);
};

export default MobileMenu;
