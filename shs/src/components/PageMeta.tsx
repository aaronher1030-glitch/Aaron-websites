import { useEffect } from "react";
import { SITE_URL } from "../config";

interface PageMetaProps {
  title: string;
  description?: string;
  path?: string;
}

function setMeta(selector: string, attribute: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const nameMatch = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (nameMatch) element.setAttribute(nameMatch[1], nameMatch[2]);
    document.head.append(element);
  }
  element.setAttribute(attribute, content);
}

export function PageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const origin =
      typeof window === "undefined" ? SITE_URL : window.location.origin;
    const fullTitle = title.includes("SHS for Dummies")
      ? title
      : `${title} — SHS for Dummies`;
    document.title = fullTitle;
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
    }
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:url"]', "content", `${origin}${path ?? "/"}`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${origin}${path ?? "/"}`;
  }, [title, description, path]);

  return null;
}
