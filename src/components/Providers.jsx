"use client";
import { SessionProvider } from "next-auth/react";

/**
 * Wraps the application with NextAuth's SessionProvider to enable
 * authentication in client components.  This file is kept simple so it
 * can be tree-shaken in the production build.
 */
export default function Providers({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}