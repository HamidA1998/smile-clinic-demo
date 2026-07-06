import type {Metadata} from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Your Smile Clinic | Private Cosmetic and General Dentistry Manchester",
  description:
    "Private cosmetic and general dentistry in Manchester city centre, with smile design, whitening, Invisalign, restorative care, and a calmer patient experience.",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
