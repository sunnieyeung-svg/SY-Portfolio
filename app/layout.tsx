import type { Metadata } from "next";
import { PortfolioLayout } from "./portfolio-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Sunnie Yeung — UI/UX & Brand Designer", template: "%s | Sunnie Yeung" },
  description: "Sunnie Yeung is a New York based UI/UX and brand designer who believes design should be intuitive and fun.",
  icons: { icon: "/images/bunbun-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PortfolioLayout>{children}</PortfolioLayout></body></html>;
}
