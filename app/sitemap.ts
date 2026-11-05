import type { MetadataRoute } from "next";
import { allPosts } from "@/lib/posts";
import { site } from "@/site";

const paths = ["/", "/about", "/speaking", "/consulting", "/writing", "/books", "/podcast", "/media", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = paths.map((path) => ({
    url: path === "/" ? `${site.url}/` : `${site.url}${path}`,
  }));
  const posts = allPosts.map((post) => ({ url: `${site.url}/writing/${post.slug}` }));
  return [...pages, ...posts];
}
