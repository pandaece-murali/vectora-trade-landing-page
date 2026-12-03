import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free Algo Trading Webinar | VectoraTrade Trading Academy",
  description:
    "Join VectoraTrade Trading Academy for a free live webinar introducing algorithmic trading, trading strategies, market analysis, AI and risk management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
