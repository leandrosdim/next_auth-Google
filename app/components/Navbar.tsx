"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";

export function Navbar() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <nav className="h-16 border-b flex items-center justify-between px-6">
        <div className="w-10" />
      </nav>
    );
  }

  return (
    <nav className="h-16 border-b flex items-center justify-between px-6">
      <button className="p-2 hover:bg-gray-100 rounded-lg transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {session?.user && (
        <div className="flex items-center gap-4">
          <button
            onClick={() => signOut()}
            className="px-4 py-2 text-sm hover:bg-gray-100 rounded-lg transition"
          >
            Log out
          </button>
          {session.user.image && (
            <Image
              src={session.user.image}
              alt="Profile"
              width={32}
              height={32}
              className="rounded-full"
            />
          )}
        </div>
      )}
    </nav>
  );
}