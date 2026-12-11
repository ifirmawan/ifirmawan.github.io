import type { Metadata } from "next";
import { plusJakarta } from "@/fonts";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ifirmawan.github.io"),
  title: "Iwan Firmawan — Full-stack Web Developer",
  description:
    "Iwan Firmawan | Full-stack Web Developer based in Purbalingga, Indonesia. Enabling efficient and user-friendly web solutions.",
  openGraph: {
    title: "Iwan Firmawan — Full-stack Web Developer",
    description:
      "Full-stack Web Developer based in Purbalingga, Indonesia. Enabling efficient and user-friendly web solutions.",
    url: "https://ifirmawan.github.io",
    images: ["/images/avatar.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.className} bg-cream text-ink antialiased`}>
        <noscript>
          <style>{`[data-fadein]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <Header />
        <main className="mx-auto w-full max-w-3xl px-6 md:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
