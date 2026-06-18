import type { Metadata } from "next";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Babyland Family Services — Held. Since 1969.",
  description:
    "Babyland Family Services is a model child and family development organization in the City of Orange, New Jersey. Early childhood education, family strengthening, a safe and nurturing home, prenatal and health care. Founded 1969. Call (862) 438-8045.",
  openGraph: {
    title: "Babyland Family Services · City of Orange, NJ",
    description:
      "Held. Since 1969. A child and family development organization built on a firm belief in the sacredness of human life.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
