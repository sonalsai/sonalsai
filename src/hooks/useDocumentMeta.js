import { useEffect } from "react";

const SITE_URL = "https://sonalsai.vercel.app";

/**
 * Rewrites the title, description and address tags in index.html for the current page.
 * Google sees the result. Most link previews do not run scripts, so they show what index.html says.
 */
export const useDocumentMeta = ({ title, description, path }) => {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const set = (selector, value, attribute = "content") =>
      document.head.querySelector(selector)?.setAttribute(attribute, value);

    document.title = title;
    set('link[rel="canonical"]', url, "href");
    set('meta[name="description"]', description);
    for (const [kind, prefix] of [["property", "og"], ["name", "twitter"]]) {
      set(`meta[${kind}="${prefix}:title"]`, title);
      set(`meta[${kind}="${prefix}:description"]`, description);
      set(`meta[${kind}="${prefix}:url"]`, url);
    }
  }, [title, description, path]);
};
