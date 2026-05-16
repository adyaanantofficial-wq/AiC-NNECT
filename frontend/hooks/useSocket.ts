"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/lib/store";
import { initSocket } from "@/lib/socket";

export const useSocket = () => {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) {
      initSocket(token);
    }
  }, [token]);
};
