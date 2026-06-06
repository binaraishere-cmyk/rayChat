"use client";

import Navbar from "./components/navbar";
import Providers from "./Providers";

export default function ClientLayout({ children, session }) {
  return (
    <Providers session={session}>
      <Navbar initialSession={session} />
      {children}
    </Providers>
  );
}