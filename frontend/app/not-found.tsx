import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export const metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <AlertTriangle className="w-24 h-24 mx-auto text-yellow-500 opacity-50" />
        </div>
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8">
          The page you're looking for might have been removed or is temporarily unavailable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition">
            Go Home
          </Link>
          <Link href="/main" className="px-6 py-2 border border-gray-600 hover:border-gray-400 rounded-lg font-semibold transition">
            Back to App
          </Link>
        </div>
      </div>
    </main>
  );
}
