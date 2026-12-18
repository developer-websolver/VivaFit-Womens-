
import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const scrollPositions = new Map<string, number>();

export default function ScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const key = location.key;

    if (navigationType === "POP") {
      const savedPosition = scrollPositions.get(key) ?? 0;

      requestAnimationFrame(() => {
        window.scrollTo(0, savedPosition);
      });
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      scrollPositions.set(key, window.scrollY);
    };
  }, [location, navigationType]);

  return null;
}
