import { useEffect } from "react";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_URL } from "./site";

type MetaInput = {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
};

function setMetaTag(
  selector: string,
  attr: "name" | "property",
  key: string,
  content: string
) {
  let el = document.querySelector(`${selector}[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useDocumentMeta({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  noIndex = false,
}: MetaInput = {}) {
  useEffect(() => {
    document.title = title;

    setMetaTag("meta", "name", "description", description);
    setMetaTag("meta", "property", "og:title", title);
    setMetaTag("meta", "property", "og:description", description);
    setMetaTag("meta", "name", "twitter:title", title);
    setMetaTag("meta", "name", "twitter:description", description);
    setMetaTag(
      "meta",
      "property",
      "og:url",
      `${SITE_URL}${path === "/" ? "/" : path}`
    );
    setMetaTag(
      "meta",
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"
    );
    setCanonical(`${SITE_URL}${path === "/" ? "/" : path}`);

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description, path, noIndex]);
}