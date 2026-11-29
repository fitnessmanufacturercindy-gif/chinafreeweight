import { contentRepository } from "../../lib/content/repository";
import { getRouteLocaleFromPath, getUnprefixedEnglishPath, toInternalLocale } from "../../lib/i18n/paths";
import { siteUrl } from "../site";
import { isUnpublishedEnglishPost } from "./blogData";

const origin = new URL(siteUrl);
const siteHost = origin.host.replace(/^www\./i, "");

export function canLinkToBlogPath(href: string, from = "/"): boolean {
  if (href.startsWith("#")) return true;
  const url = URL.parse(href, new URL(from, origin));
  if (!url || !["http:", "https:"].includes(url.protocol) || url.host.replace(/^www\./i, "") !== siteHost) return true;

  const path = getUnprefixedEnglishPath(url.pathname);
  const englishPost = path.match(/^\/resources\/([^/]+)$/);
  if (englishPost && isUnpublishedEnglishPost(englishPost[1])) return false;

  const routeLocale = getRouteLocaleFromPath(path);
  const locale = routeLocale ? toInternalLocale(routeLocale) : "en";
  return !locale || !contentRepository.isUnpublishedBlogPath(locale, path);
}
