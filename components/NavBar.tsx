import React from "react";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-emerald-700 hover:text-emerald-800"
        >
          TravelLocal
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 text-sm text-stone-500">
            {["Destinations", "Inspiration"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-stone-900 transition-colors"
                  aria-label={`${item} (placeholder)`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
