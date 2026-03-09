import { fetchJson } from "./fetchJson";
import type { Post, CreatePostBody, CreatedPostResponse } from "../types/post";
import type { Comment } from "../types/comment";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export function getPosts(limit = 10): Promise<Post[]> {
  return fetchJson<Post[]>(`${BASE_URL}/posts?_limit=${limit}`);
}

export function getCommentsByPostId(postId: number): Promise<Comment[]> {
  return fetchJson<Comment[]>(`${BASE_URL}/posts/${postId}/comments`);
}

export function createPost(body: CreatePostBody): Promise<CreatedPostResponse> {
  return fetchJson<CreatedPostResponse>(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

export async function deletePost(postId: number): Promise<void> {
  await fetchJson(`${BASE_URL}/posts/${postId}`, {
    method: "DELETE",
  });
}
