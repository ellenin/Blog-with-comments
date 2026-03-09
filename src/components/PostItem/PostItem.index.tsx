import type { Post } from "../../types/post";
import type { Comment } from "../../types/comment";
import { ErrorBlock } from "../ErrorBlock/ErrorBlock.index";
import {
  Card,
  Title,
  Body,
  ButtonsRow,
  Button,
  CommentsBlock,
  CommentItem,
} from "./PostItem.style";

interface PostItemProps {
  post: Post;

  isExpanded: boolean;
  onToggleComments: (postId: number) => void;

  comments: Comment[] | undefined;
  isLoadingComments: boolean;
  commentsError: string | null;

  onDelete: (postId: number) => void;
  isDeleting: boolean;
}

export function PostItem({
  post,
  isExpanded,
  onToggleComments,
  comments,
  isLoadingComments,
  commentsError,
  onDelete,
  isDeleting,
}: PostItemProps) {
  return (
    <Card>
      <Title>{post.title}</Title>
      <Body>{post.body}</Body>

      <ButtonsRow>
        <Button onClick={() => onToggleComments(post.id)}>
          {isExpanded ? "Скрыть комментарии" : "Показать комментарии"}
        </Button>

        <Button onClick={() => onDelete(post.id)} disabled={isDeleting}>
          {isDeleting ? "Удаление..." : "Удалить"}
        </Button>
      </ButtonsRow>

      <CommentsBlock className={isExpanded ? "expanded" : ""}>
        {isLoadingComments && <p>Загрузка комментариев...</p>}

        {commentsError && <ErrorBlock message={commentsError} />}

        {!isLoadingComments && !commentsError && comments && (
          <div>
            {comments.map((comment) => (
              <CommentItem key={comment.id}>
                <b>
                  {comment.email} — {comment.name}
                </b>
                <p>{comment.body}</p>
              </CommentItem>
            ))}
          </div>
        )}
      </CommentsBlock>
    </Card>
  );
}
