import { useCallback, useEffect, useState } from "react";
import { getUserPosts } from "../services/userService";
import getErrorMessage from "../utils/getErrorMessage";

export default function useUserPosts(userId) {
  const [result, setResult] = useState({ userId: null, posts: null, error: null });

  useEffect(() => {
    if (!userId) return;
    let ignore = false;

    getUserPosts(userId)
      .then((posts) => {
        if (!ignore) setResult({ userId, posts, error: null });
      })
      .catch((err) => {
        if (!ignore) {
          setResult({
            userId,
            posts: null,
            error: getErrorMessage(err, "Could not load your posts."),
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  const isCurrent = result.userId === userId;

  const removePost = useCallback((postId) => {
    setResult((prev) => ({
      ...prev,
      posts: prev.posts?.filter((post) => post._id !== postId) ?? null,
    }));
  }, []);

  return {
    posts: isCurrent ? result.posts : null,
    error: isCurrent ? result.error : null,
    isLoading: Boolean(userId) && !isCurrent,
    removePost,
  };
}
