import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const colors = {
	backdrop: "#020618",
	surface: "#0f172b",
	stroke: "#314158",
	heading: "#f8fafc",
	muted: "#90a1b9",
	faint: "#45556c",
	accent: "#7c86ff",
	highlight: "#ffb86a",
	teal: "#00d5be",
};

type OgImageInput = {
	kicker: string;
	title: string;
	subtitle: string;
	footer: string;
	titleSize?: number;
};

export function renderOgImage({
	kicker,
	title,
	subtitle,
	footer,
	titleSize = 92,
}: OgImageInput) {
	const lines = [
		{ key: "kicker", text: kicker, color: colors.muted, size: 34, weight: 400 },
		{
			key: "title",
			text: title,
			color: colors.heading,
			size: titleSize,
			weight: 700,
		},
		{
			key: "subtitle",
			text: `> ${subtitle}`,
			color: colors.teal,
			size: 38,
			weight: 400,
		},
		{
			key: "footer",
			text: `// ${footer}`,
			color: colors.highlight,
			size: 28,
			weight: 400,
		},
	];

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				padding: 56,
				background: colors.backdrop,
				backgroundImage: `radial-gradient(circle at 12% 8%, rgba(97, 95, 255, 0.28), rgba(2, 6, 24, 0) 45%), radial-gradient(circle at 92% 96%, rgba(255, 184, 106, 0.14), rgba(2, 6, 24, 0) 40%)`,
			}}
		>
			<div
				style={{
					flex: 1,
					display: "flex",
					flexDirection: "column",
					background: colors.surface,
					border: `2px solid ${colors.stroke}`,
					borderRadius: 24,
					overflow: "hidden",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						height: 64,
						padding: "0 28px",
						borderBottom: `2px solid ${colors.stroke}`,
					}}
				>
					<div style={{ display: "flex", gap: 12 }}>
						<div
							style={{
								width: 16,
								height: 16,
								borderRadius: 8,
								background: "#ff5f57",
							}}
						/>
						<div
							style={{
								width: 16,
								height: 16,
								borderRadius: 8,
								background: "#febc2e",
							}}
						/>
						<div
							style={{
								width: 16,
								height: 16,
								borderRadius: 8,
								background: "#28c840",
							}}
						/>
					</div>
					<div
						style={{
							display: "flex",
							marginLeft: 28,
							fontSize: 22,
							color: colors.muted,
						}}
					>
						portfolio.tsx
					</div>
				</div>
				<div
					style={{
						flex: 1,
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						gap: 22,
						padding: "0 48px 0 32px",
					}}
				>
					{lines.map((line, index) => (
						<div
							key={line.key}
							style={{ display: "flex", alignItems: "center" }}
						>
							<div
								style={{
									display: "flex",
									width: 56,
									fontSize: 24,
									color: colors.faint,
								}}
							>
								{index + 1}
							</div>
							<div
								style={{
									display: "flex",
									fontSize: line.size,
									fontWeight: line.weight,
									color: line.color,
									lineHeight: 1.15,
								}}
							>
								{line.text}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>,
		{ ...ogSize },
	);
}
