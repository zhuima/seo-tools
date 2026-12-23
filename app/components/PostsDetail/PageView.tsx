"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PageView({ url }: { url: string }) {
  const path = usePathname();
  useEffect(() => {
    if (location.origin !== new URL(url).origin || location.pathname !== path) return;
    void fetch("/api/pageview", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, hostname: location.origin, referrer: "" }),
    }).catch(() => undefined);
  }, [path, url]);
  return null;
}
