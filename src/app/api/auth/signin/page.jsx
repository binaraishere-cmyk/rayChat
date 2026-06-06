"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";

export default function LoginButtons() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-sm sm:max-w-md rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl p-6 sm:p-8 flex flex-col items-center gap-5 sm:gap-6">

        <Image
          src="/chatify.png"
          width={56}
          height={56}
          alt="Chatify Logo"
          className="rounded-2xl ring-1 ring-white/10 shadow-lg w-12 h-12 sm:w-14 sm:h-14"
        />

        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Welcome
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-zinc-400">
            Sign in to continue to your account
          </p>
        </div>

        <button
          onClick={() => signIn("google", {callbackUrl: "/"})}
          className="w-full flex items-center justify-center gap-3 px-5 sm:px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer font-medium text-white backdrop-blur-md text-sm sm:text-base"
        >
          <Image
            src="/google.svg"
            width={28}
            height={28}
            alt="Google"
            className="sm:w-[34px] sm:h-[34px]"
          />
          Continue with Google
        </button>

      </div>
    </div>
  );
}