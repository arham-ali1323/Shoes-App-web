import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: {
    default: "Shoe Web - Premium Sneaker Store",
    template: "%s | Shoe Web"
  },
  description:
    "Premium sneaker and fashion eCommerce experience with smooth animations and a modern, conversion-focused UI.",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-white antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}


