"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-base font-bold text-purple-700 hover:text-purple-800"
        >
          She Can Foundation
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/#contact" className="text-gray-600 hover:text-purple-700 transition-colors">
            Contact
          </Link>

          {session ? (
            <>
              <Link href="/admin" className="text-gray-600 hover:text-purple-700 transition-colors">
                Admin
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-lg bg-gray-100 px-4 py-1.5 text-gray-700
                           hover:bg-gray-200 transition-colors text-xs font-medium"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-purple-600 px-4 py-1.5 text-white
                         hover:bg-purple-700 transition-colors text-xs font-medium"
            >
              Admin login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
