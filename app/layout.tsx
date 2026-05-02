import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuratKerja.ai",
  description: "AI Assistant Sekira - Generate formal letters easily with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@500;600&family=Lora:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-background text-on-background font-body-md min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
