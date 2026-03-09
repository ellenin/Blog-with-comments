export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface CreatePostBody {
  title: string;
  body: string;
  userId: number;
}

export interface CreatedPostResponse {
  id: number;
  title: string;
  body: string;
  userId: number;
}
