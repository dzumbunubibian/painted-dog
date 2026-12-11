
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Painted Dog Conservation",
  description:
    "Wildlife conservation, community engagement and protection of African painted dogs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
