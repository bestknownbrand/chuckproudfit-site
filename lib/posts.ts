import posts from "./posts.json";

export type Post = {
  slug: string;
  title: string;
  date: string;
  sourceUrl: string;
  excerpt: string;
  body: string[];
};

export const allPosts = posts as Post[];

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug);
}
