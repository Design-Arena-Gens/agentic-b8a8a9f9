import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kindergarten Management System",
  description: "Complete kindergarten management solution",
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
