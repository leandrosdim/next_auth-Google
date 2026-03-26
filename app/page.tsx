"use client";

import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const hasCreatedUser = useRef(false);

  useEffect(() => {
    if (session?.user && !hasCreatedUser.current) {
      hasCreatedUser.current = true;
      fetch("/api/auth/user", { method: "POST" });
    }
  }, [session]);

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold">Welcome</h1>

      {!session?.user ? (
        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Sign In with Google
        </button>
      ) : (
        <>
          {session.user.image && (
            <Image
              src={session.user.image}
              alt="Profile"
              width={80}
              height={80}
              className="rounded-full"
            />
          )}
          <p className="text-lg">You are signed in!</p>
          <p className="text-gray-600">{session.user.email}</p>
        </>
      )}
    </div>
  );
}