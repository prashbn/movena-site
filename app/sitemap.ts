import type { MetadataRoute } from "next";

import { blogPath, blogPosts } from "@/lib/blog";
import { canonicalUrl, publicRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicRoutes.map((route) => ({
      url: canonicalUrl(route.path),
      ...(["/", "/gym-crm/", "/platform/"].includes(route.path) ? { lastModified: "2026-12-13" } : {}),
      ...(route.path === "/pricing/"
        ? { lastModified: "2026-09-04" }
        : {}),
    })),
    ...blogPosts.map((post) => ({
      url: canonicalUrl(blogPath(post.slug)),
      lastModified: "modified" in post ? post.modified : post.published,
    })),
  ];
}
