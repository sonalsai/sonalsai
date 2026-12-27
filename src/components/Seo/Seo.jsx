import { SITE_URL } from "../../constants/site";

/**
 * A page's title, description, address and structured data. React moves the tags into <head>,
 * and scripts/prerender.jsx puts them in the HTML file. Without a path the page stays out of Google.
 */
const Seo = ({ title, description, path, data }) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta name="robots" content={path ? "max-image-preview:large" : "noindex"} />
    {path && <link rel="canonical" href={SITE_URL + path} />}
    {path && <meta property="og:url" content={SITE_URL + path} />}
    {data && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
      />
    )}
  </>
);

export default Seo;
