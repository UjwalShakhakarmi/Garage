import { useEffect, useState } from "react";

/**
 * Custom hook to detect if code is running on client-side
 * Useful for preventing hydration mismatches in Next.js
 *
 * @returns boolean indicating if the component has mounted on client
 *
 * @example
 * const isMounted = useMounted();
 *
 * if (!isMounted) return null; // or return server-safe content
 * return <ClientOnlyComponent />;
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
