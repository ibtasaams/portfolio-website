"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export function SignInWithGitHub() {
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        router.push("/community-wall");
      }
    };

    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [router]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="rounded-lg bg-white p-6 shadow-lg">
        <p className="mb-4 text-black">GitHub Sign In is currently disabled.</p>
        <button
          onClick={() => router.push("/community-wall")}
          className="flex w-full items-center justify-center gap-2 rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-800"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
