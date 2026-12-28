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
      <body className={`${plusJakarta.className} flex min-h-screen flex-col bg-cream text-ink antialiased`}>
        <noscript>
          <style>{`[data-fadein]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col border-x border-zinc-200">
          <Header />
          <main className="min-w-0 flex-1 px-5 sm:px-6 md:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
