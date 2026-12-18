
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NAJARNY AI",
  description: "Your personal AI assistant, powered by Najarny.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
