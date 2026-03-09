import type { Post } from "../../types/post";
import type { Comment } from "../../types/comment";
import { ListWrapper } from "./PostsList.style";
import { PostItem } from "../PostItem/PostItem.index";

interface PostsListProps {
  posts: Post[];

  expandedPostIds: number[];
  onToggleComments: (postId: number) => void;

  commentsByPostId: Record<number, Comment[]>;
  commentsLoadingByPostId: Record<number, boolean>;
  commentsErrorByPostId: Record<number, string | null>;

  onDeletePost: (postId: number) => void;
  deletingPostIds: number[];
}

export function PostsList({
  posts,
  expandedPostIds,
  onToggleComments,
  commentsByPostId,
  commentsLoadingByPostId,
  commentsErrorByPostId,
  onDeletePost,
  deletingPostIds,
}: PostsListProps) {
  return (
    <ListWrapper>
      {posts.map((post) => {
        const isExpanded = expandedPostIds.includes(post.id);
        const isDeleting = deletingPostIds.includes(post.id);

        return (
          <PostItem
            key={post.id}
            post={post}
            isExpanded={isExpanded}
            onToggleComments={onToggleComments}
            comments={commentsByPostId[post.id]}
            isLoadingComments={commentsLoadingByPostId[post.id] ?? false}
            commentsError={commentsErrorByPostId[post.id] ?? null}
            onDelete={onDeletePost}
            isDeleting={isDeleting}
          />
        );
      })}
    </ListWrapper>
  );
}
