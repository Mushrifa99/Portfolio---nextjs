import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "👩🏻‍💻 Mushrifa | Full Stack Developer",
  description: "Mushrifa - Full Stack Web Developer and App Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
