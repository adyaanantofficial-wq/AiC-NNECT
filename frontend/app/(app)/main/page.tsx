"use client";

import { useRouter } from "next/navigation";

export default function MainPage() {
  const router = useRouter();

  return (
    <div className="flex-1 flex items-center justify-center bg-[#1e1f22]">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Welcome to Connect</h1>
        <p className="text-gray-400 mb-8">Select a server and channel to start chatting</p>
        <button
          onClick={() => router.refresh()}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold"
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
