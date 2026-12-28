import { useEffect } from "react";

/** Colours the whole page, and the browser's own bar on phones that allow it. On a dark colour, .on-ground words turn white. */
export const useGround = (color, dark = false) => {
  useEffect(() => {
    document.documentElement.style.setProperty("--ground", color);
    document.documentElement.toggleAttribute("data-dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [color, dark]);
};
