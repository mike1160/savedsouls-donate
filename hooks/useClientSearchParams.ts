"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Leest de querystring pas in de browser (na mount), zodat pagina's statisch gebouwd kunnen worden.
 * Next's useSearchParams() zonder Suspense maakt de hele pagina client-only bij prerenderen.
 * De eerste render ziet lege params; effecten die op een param reageren lopen daarna vanzelf.
 */
export function useClientSearchParams(): URLSearchParams {
  const pathname = usePathname();
  const [params, setParams] = useState<URLSearchParams>(() => new URLSearchParams());
  useEffect(() => {
    const read = () => setParams(new URLSearchParams(window.location.search));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [pathname]);
  return params;
}
