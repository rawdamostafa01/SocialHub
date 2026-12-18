import { useCallback, useEffect, useState } from "react";
import { getPosts } from "../services/postService";
import getErrorMessage from "../utils/getErrorMessage";

const PAGE_SIZE = 10;

export default function usePosts() {
  const [posts, setPosts] = useState(null); // null = first load not finished
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const loadPage = useCallback(async (pageNumber, { replace }) => {
    try {
      const data = await getPosts({ page: pageNumber, limit: PAGE_SIZE });
      const incoming = data.posts ?? [];

      setPosts((previous) => {
        if (replace || !previous) return incoming;
        // Avoid duplicates if a new post was added while paging.
        const known = new Set(previous.map((post) => post._id));
        return [...previous, ...incoming.filter((p) => !known.has(p._id))];
      });
      setPage(pageNumber);
      setHasMore(incoming.length === PAGE_SIZE);
      setError(null);
    } catch (err) {
      setError(getErrorMessage(err, "Could not load posts."));
    }
  }, []);

  useEffect(() => {
    loadPage(1, { replace: true });
  }, [loadPage]);

  const refresh = useCallback(() => {
    setError(null);
    return loadPage(1, { replace: true });
  }, [loadPage]);

  const loadMore = useCallback(async () => {
    setIsLoadingMore(true);
    await loadPage(page + 1, { replace: false });
    setIsLoadingMore(false);
  }, [loadPage, page]);

  // Remove a deleted post from the list without reloading.
  const removePost = useCallback((postId) => {
    setPosts((previous) => previous?.filter((post) => post._id !== postId) ?? null);
  }, []);

  return {
    posts,
    isLoading: posts === null && !error,
    isLoadingMore,
    hasMore,
    error,
    refresh,
    loadMore,
    removePost,
  };
}
