import { useEffect } from "react";

/** Colours the whole page, and the browser's own bar on phones that allow it. */
export const useGround = (color) => {
  useEffect(() => {
    document.documentElement.style.setProperty("--ground", color);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [color]);
};
