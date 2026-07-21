import { useEffect } from "react";
import { useRouter } from "next/router";

/**
 * Entry point — currently goes straight to checkout.
 * Pre-flow screens (onboarding, home, category browse, product detail, etc.)
 * will live here and link through to /checkout when ready.
 */
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/checkout");
  }, []);
  return null;
}
