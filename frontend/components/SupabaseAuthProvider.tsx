"use client";

import { useSupabaseAuth } from "@/lib/supabase-auth-store";
import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

export function SupabaseAuthProvider({ children }: { children: ReactNode }) {
  const { checkUser } = useSupabaseAuth();
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated on mount
    const checkAuth = async () => {
      await checkUser();
    };
    checkAuth();
  }, [checkUser]);

  return <>{children}</>;
}
