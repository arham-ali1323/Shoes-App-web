import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MainLayout({ children }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-950 text-white">
      <header className="border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-semibold text-black">
              SW
            </span>
            <span className="text-xs font-medium tracking-[0.2em] text-neutral-300">
              SHOE WEB
            </span>
          </Link>
          <nav className="flex items-center gap-5 text-xs font-medium text-neutral-300">
            <Link href="/shop" className="hover:text-white">
              Shop
            </Link>
            <Link href="/collections" className="hover:text-white">
              Collections
            </Link>
            <Link href="/about" className="hidden hover:text-white sm:inline-flex">
              About
            </Link>
            <Link href="/cart" className="hover:text-white">
              Cart
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-white/10 bg-neutral-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Shoe Web. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/admin" className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


