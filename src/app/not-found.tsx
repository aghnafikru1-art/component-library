import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <p className="text-6xl font-bold text-gray-900">404</p>
        <h1 className="mt-3 text-xl font-semibold text-gray-900">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <Button className="rounded-full bg-gray-900 text-white hover:bg-gray-800">
            Back to library
          </Button>
        </Link>
      </div>
    </div>
  );
}
