import { useCallback, useRef } from "react";
import { toast } from "react-toastify";
import * as postService from "../services/postService";
import * as commentService from "../services/commentService";
import getErrorMessage from "../utils/getErrorMessage";

const idOf = (item) => item?._id ?? item;

// All the actions a user can do on one post:
// like, edit, delete, add / edit / delete comment.
export default function usePostActions({
  post,
  userId,
  replacePost,
  onDeleted,
}) {
  const likeBusy = useRef(false);
  const postId = post._id;

  const likes = Array.isArray(post.likes) ? post.likes : [];
  const isLiked = Boolean(userId) && likes.some((like) => idOf(like) === userId);

  // Re-load this post from the server (used after comment / edit changes).
  const refresh = useCallback(async () => {
    replacePost(await postService.getPost(postId));
  }, [postId, replacePost]);

  // Runs an action; shows a toast on error; returns true / false.
  async function run(action, fallbackMessage) {
    try {
      await action();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, fallbackMessage));
      return false;
    }
  }

  async function toggleLike() {
    if (!userId || likeBusy.current) return;
    likeBusy.current = true;

    // Optimistic update: change the UI first, undo if the request fails.
    const nextLikes = isLiked
      ? likes.filter((like) => idOf(like) !== userId)
      : [...likes, userId];
    replacePost({ ...post, likes: nextLikes });

    const ok = await run(
      () => postService.toggleLike(postId),
      "Could not update your like.",
    );
    if (!ok) replacePost(post);
    likeBusy.current = false;
  }

  function editPost(body) {
    return run(async () => {
      await postService.updatePost(postId, { body });
      await refresh();
      toast.success("Post updated");
    }, "Could not update the post.");
  }

  async function deletePost() {
    if (!window.confirm("Delete this post?")) return;
    const ok = await run(
      () => postService.deletePost(postId),
      "Could not delete the post.",
    );
    if (ok) {
      toast.success("Post deleted");
      onDeleted?.(postId);
    }
  }

  function addComment(content) {
    return run(async () => {
      await commentService.addComment(postId, { content });
      await refresh();
    }, "Could not add the comment.");
  }

  function editComment(commentId, content) {
    return run(async () => {
      await commentService.updateComment(postId, commentId, { content });
      await refresh();
    }, "Could not update the comment.");
  }

  async function deleteComment(commentId) {
    if (!window.confirm("Delete this comment?")) return;
    await run(async () => {
      await commentService.deleteComment(postId, commentId);
      await refresh();
    }, "Could not delete the comment.");
  }

  return {
    isLiked,
    likesCount: likes.length,
    toggleLike,
    editPost,
    deletePost,
    addComment,
    editComment,
    deleteComment,
  };
}
