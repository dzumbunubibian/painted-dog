
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "#about" },
    { name: "Our Programmes", href: "#programmes" },
    { name: "Projects", href: "#projects" },
    { name: "News", href: "#news" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/painted-dogs-logo.jpg"
            alt="Painted Dog Conservation logo"
            width={65}
            height={65}
            className="h-14 w-14 object-contain"
            priority
          />
          <div>
            <h1 className="text-lg font-extrabold tracking-wide text-[black]">
              PAINTED DOG
            </h1>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Conservation
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition hover:text-orange-600"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#involved"
            className="rounded-md bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
          >
            Get Involved
          </Link>
          <Link
  href="/login"
  className="text-sm font-semibold text-gray-700 transition hover:text-orange-600"
>
  Login
</Link>

<Link
  href="/signup"
  className="rounded-md bg-orange-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
>
  Sign Up
</Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-[#183d2b] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-gray-700 hover:text-orange-600"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#involved"
              onClick={() => setMenuOpen(false)}
              className="rounded-md bg-orange-600 px-5 py-3 text-center font-bold text-white"
            >
              Get Involved
            </Link>
            <Link
  href="/login"
  onClick={() => setMenuOpen(false)}
  className="font-semibold text-gray-700 hover:text-orange-600"
>
  Login
</Link>

<Link
  href="/signup"
  onClick={() => setMenuOpen(false)}
  className="rounded-md bg-orange-600 px-5 py-3 text-center font-bold text-white"
>
  Sign Up
</Link>
          </div>
        </div>
      )}
    </header>
  );
}
