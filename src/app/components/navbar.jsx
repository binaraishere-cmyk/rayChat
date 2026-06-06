"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Navbar({ initialSession }) {
  const { data: session, status } = useSession();
  const effectiveSession = session ?? initialSession;
  const isLoading = status === "loading" && effectiveSession === undefined;

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(56,189,248,0.08)] sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-lg font-semibold tracking-wide text-white">
        ❄️ Realtime Chat
      </h1>

      {/* Auth Buttons */}
      <div className="flex items-center space-x-4">
        {isLoading ? (
          <span className="text-gray-400 text-sm">Loading...</span>
        ) : !effectiveSession ? (
          <button
            className="px-4 py-2 bg-cyan-700/50 hover:bg-cyan-700 rounded-lg text-white font-medium transition"
            onClick={() => signIn("github")}
          >
            Sign In
          </button>
        ) : (
          <>
            <div className="flex items-center gap-2">
              {effectiveSession.user?.image && (
                <img
                  src={effectiveSession.user.image}
                  alt="avatar"
                  className="w-8 h-8 rounded-full"
                />
              )}
              <span className="text-white">{effectiveSession.user?.name}</span>
            </div>
            <button
              className="px-4 py-2 bg-red-700/50 hover:bg-red-700 rounded-lg text-white font-medium transition"
              onClick={() => signOut()}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}