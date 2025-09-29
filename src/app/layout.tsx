import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "ZenithFlix",
	description: "ZenithFlix app (NextJS, Tailwind, React, PrimeReact)",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className="antialiased p-2">{children}</body>
		</html>
	);
}
