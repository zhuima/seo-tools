"use client";
import { useState } from "react";

export default function Mark({ name, icon }: { name: string; icon: string | null }) {
  const [failed, setFailed] = useState(false);
  return (
    <span aria-hidden="true" className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-orange-50 font-bold uppercase text-orange-800">
      {icon && !failed ?
        // The icon host may be unavailable. Retain the same-sized text fallback.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} width={44} height={44} loading="lazy" referrerPolicy="no-referrer" alt="" className="h-full w-full bg-white object-contain" onError={() => setFailed(true)} />
        : name.slice(0, 2)}
    </span>
  );
}
