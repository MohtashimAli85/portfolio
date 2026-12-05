"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import MenuIcon from "@/app/icons/social/MenuIcon";
import { Button } from "@/components/ui/button";
import { prefersReducedMotion } from "@/lib/utils";
import Item from "./nav-item";
import navbarRoutes from "./routes";

const MENU_ID = "mobile-menu";
const REVEAL_DELAY = 600;

const MobileMenu = () => {
	const [open, setOpen] = useState(false);
	const [showItems, setShowItems] = useState(false);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const menuRef = useRef<HTMLUListElement>(null);
	const reduceMotion = prefersReducedMotion();

	const update = useCallback((nextOpen: boolean) => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
		setOpen(nextOpen);
		timeoutRef.current = setTimeout(
			() => {
				setShowItems(nextOpen);
				timeoutRef.current = null;
			},
			prefersReducedMotion() ? 0 : REVEAL_DELAY,
		);
	}, []);

	const handleToggle = () => update(!open);

	const handleClose = () => {
		update(false);
		buttonRef.current?.focus();
	};

	useEffect(() => {
		if (!open) return;

		menuRef.current?.querySelector("a")?.focus();

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				update(false);
				buttonRef.current?.focus();
				return;
			}
			if (e.key !== "Tab") return;

			const focusables: HTMLElement[] = Array.from(
				menuRef.current?.querySelectorAll("a") ?? [],
			);
			if (buttonRef.current) focusables.unshift(buttonRef.current);
			if (focusables.length === 0) return;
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
			if (e.matches) update(false);
		};

		document.addEventListener("keydown", handleKeyDown);
		desktop.addEventListener("change", handleDesktop);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			desktop.removeEventListener("change", handleDesktop);
		};
	}, [open, update]);

	useEffect(
		() => () => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		},
		[],
	);

	return (
		<>
			<Button
				ref={buttonRef}
				type="button"
				variant="ghost"
				aria-label={open ? "Close menu" : "Open menu"}
				aria-expanded={open}
				aria-controls={MENU_ID}
				className="px-4.5 relative z-20 lg:hidden h-full aria-expanded:[&>svg]:text-primary-background"
				onClick={handleToggle}
			>
				<MenuIcon />
			</Button>
			<div
				aria-hidden="true"
				style={{
					clipPath: `inset(0% 0% ${open ? "0%" : "100%"} 0%)`,
				}}
				className="left-4.25 top-4.25 h-[calc(100%-34px)] z-10 transition-[clip-path] duration-1200 ease-in-out-quart fixed bottom-0 w-[calc(100vw-34px)] mx-auto bg-primary-inverted rounded-lg will-change-[clip-path] lg:hidden"
			></div>
			<ul
				id={MENU_ID}
				ref={menuRef}
				inert={!open}
				className={`   top-18.5  fixed  h-[calc(100vh-141px)] inset-0 lg:hidden grid place-content-center gap-4 ${
					showItems ? "opacity-100 z-20" : "opacity-0 -z-10 "
				}        `}
			>
				{navbarRoutes.map((route, index) => (
					<li key={route.href}>
						<Item
							route={route}
							onClick={handleClose}
							isMobile
							delay={
								open && !reduceMotion
									? `${REVEAL_DELAY + index * 100}ms`
									: "0ms"
							}
							open={open}
						/>
					</li>
				))}
			</ul>
		</>
	);
};

export default MobileMenu;
