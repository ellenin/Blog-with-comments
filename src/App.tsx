import { useEffect, useState } from "react";
import {
  createPost,
  deletePost,
  getCommentsByPostId,
  getPosts,
} from "./api/posts";
import type { Post } from "./types/post";
import type { Comment } from "./types/comment";
import { PostsList } from "./components/PostsList/PostsList.index";
import { ErrorBlock } from "./components/ErrorBlock/ErrorBlock.index";
import {
  PageWrapper,
  FormCard,
  FormTitle,
  Input,
  Textarea,
  Button,
} from "./App.style";

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(false);
  const [postsError, setPostsError] = useState<string | null>(null);

  const [expandedPostIds, setExpandedPostIds] = useState<number[]>([]);
  const [commentsByPostId, setCommentsByPostId] = useState<
    Record<number, Comment[]>
  >({});
  const [commentsLoadingByPostId, setCommentsLoadingByPostId] = useState<
    Record<number, boolean>
  >({});
  const [commentsErrorByPostId, setCommentsErrorByPostId] = useState<
    Record<number, string | null>
  >({});

  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [createPostError, setCreatePostError] = useState<string | null>(null);

  const [deletingPostIds, setDeletingPostIds] = useState<number[]>([]);
  const [deletePostError, setDeletePostError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        setIsLoadingPosts(true);
        setPostsError(null);
        const data = await getPosts(10);
        setPosts(data);
      } catch (error) {
        setPostsError(
          error instanceof Error ? error.message : "Неизвестная ошибка",
        );
      } finally {
        setIsLoadingPosts(false);
      }
    }
    loadPosts();
  }, []);

  async function handleToggleComments(postId: number) {
    const isAlreadyExpanded = expandedPostIds.includes(postId);

    if (isAlreadyExpanded) {
      setExpandedPostIds(expandedPostIds.filter((id) => id !== postId));
      return;
    }

    if (commentsLoadingByPostId[postId]) return;

    setExpandedPostIds([...expandedPostIds, postId]);

    if (commentsByPostId[postId]) return;

    try {
      setCommentsLoadingByPostId((prev) => ({ ...prev, [postId]: true }));
      setCommentsErrorByPostId((prev) => ({ ...prev, [postId]: null }));

      const data = await getCommentsByPostId(postId);
      setCommentsByPostId((prev) => ({ ...prev, [postId]: data }));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Неизвестная ошибка";
      setCommentsErrorByPostId((prev) => ({ ...prev, [postId]: message }));
    } finally {
      setCommentsLoadingByPostId((prev) => ({ ...prev, [postId]: false }));
    }
  }

  async function handleCreatePost() {
    try {
      setIsCreatingPost(true);
      setCreatePostError(null);

      const created = await createPost({
        title: newPostTitle,
        body: newPostBody,
        userId: 1,
      });

      const maxExistingId =
        posts.length > 0 ? Math.max(...posts.map((p) => p.id)) : 100;
      const localId = maxExistingId + 1;

      const newPost = {
        userId: created.userId,
        id: localId,
        title: created.title,
        body: created.body,
      };

      setPosts((prev) => [newPost, ...prev]);
      setNewPostTitle("");
      setNewPostBody("");
    } catch (error) {
      setCreatePostError(
        error instanceof Error ? error.message : "Неизвестная ошибка",
      );
    } finally {
      setIsCreatingPost(false);
    }
  }

  async function handleDeletePost(postId: number) {
    try {
      setDeletePostError(null);
      setDeletingPostIds((prev) => [...prev, postId]);

      if (postId > 100) {
        setPosts((prev) => prev.filter((post) => post.id !== postId));
        setExpandedPostIds((prev) => prev.filter((id) => id !== postId));
      } else {
        await deletePost(postId);
        setPosts((prev) => prev.filter((post) => post.id !== postId));
        setExpandedPostIds((prev) => prev.filter((id) => id !== postId));
      }
    } catch (error) {
      setDeletePostError(
        error instanceof Error ? error.message : "Неизвестная ошибка",
      );
    } finally {
      setDeletingPostIds((prev) => prev.filter((id) => id !== postId));
    }
  }

  return (
    <PageWrapper>
      <h1>Блог</h1>
      {deletePostError && <ErrorBlock message={deletePostError} />}

      <FormCard>
        <FormTitle>Создать новый пост</FormTitle>
        {createPostError && <ErrorBlock message={createPostError} />}

        <Input
          type="text"
          placeholder="Заголовок"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />

        <Textarea
          placeholder="Описание"
          value={newPostBody}
          onChange={(e) => setNewPostBody(e.target.value)}
        />

        <Button
          onClick={handleCreatePost}
          disabled={isCreatingPost || !newPostTitle || !newPostBody}
        >
          {isCreatingPost ? "Создание..." : "Создать пост"}
        </Button>
      </FormCard>

      {isLoadingPosts && <p>Загрузка...</p>}
      {postsError && <ErrorBlock message={postsError} />}
      {!isLoadingPosts && !postsError && posts.length === 0 && (
        <p>Нет постов</p>
      )}
      {!isLoadingPosts && !postsError && posts.length > 0 && (
        <PostsList
          posts={posts}
          expandedPostIds={expandedPostIds}
          onToggleComments={handleToggleComments}
          commentsByPostId={commentsByPostId}
          commentsLoadingByPostId={commentsLoadingByPostId}
          commentsErrorByPostId={commentsErrorByPostId}
          onDeletePost={handleDeletePost}
          deletingPostIds={deletingPostIds}
        />
      )}
    </PageWrapper>
  );
}
