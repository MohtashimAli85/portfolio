import type { FC } from "react";

interface Props {
	color: "primary" | "secondary" | "secondary2";
	top?: number | "unset";
	left?: number | "unset";
	right?: number | "unset";
	bottom?: number | "unset";
	className?: string;
}

const Shadow: FC<Props> = ({
	className = "",
	color,
	top = "unset",
	left = "unset",
	right = "unset",
	bottom = "unset",
}) => {
	const bgColor = {
		primary: "bg-[#00D5BE]",
		secondary: "bg-[#615FFF]",
		secondary2: "bg-secondary",
	};

	const rounded = {
		primary: "rounded-tr-[50%] rounded-bl-[50%]",
		secondary: "rounded-br-[50%] rounded-bl-[50%]",
		secondary2: "rounded-br-[50%] rounded-bl-[50%]",
	};

	// opacity-40 + blur-[87px] match the Figma spec's exact token values;
	// the green blob also carries Figma's 1px solid black border.
	const border = {
		primary: "border border-black",
		secondary: "",
		secondary2: "",
	};

	return (
		<div
			aria-hidden="true"
			style={{ top, left, right, bottom }}
			className={`absolute opacity-40 blur-[87px] w-[70%] h-[60%] lg:w-1/2 lg:h-1/2 ${bgColor[color]} ${rounded[color]} ${border[color]} ${className}`}
		></div>
	);
};

export default Shadow;
