import { useCallback, useEffect, useState } from "react";
import * as notificationService from "../services/notificationService";
import getErrorMessage from "../utils/getErrorMessage";
import notificationInfo from "../utils/notificationInfo";
import useNotificationCount from "./useNotificationCount";

const PAGE_SIZE = 10;

export default function useNotifications() {
  const { refreshUnread } = useNotificationCount();
  const [items, setItems] = useState(null); // null = first load not finished
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const loadPage = useCallback(async (pageNumber, { replace }) => {
    try {
      const incoming = await notificationService.getNotifications({
        page: pageNumber,
        limit: PAGE_SIZE,
      });
      setItems((previous) => {
        if (replace || !previous) return incoming;
        const known = new Set(previous.map((n) => notificationInfo(n).id));
        return [
          ...previous,
          ...incoming.filter((n) => !known.has(notificationInfo(n).id)),
        ];
      });
      setPage(pageNumber);
      setHasMore(incoming.length === PAGE_SIZE);
      setError(null);
    } catch (err) {
      setError(getErrorMessage(err, "Could not load notifications."));
    }
  }, []);

  useEffect(() => {
    loadPage(1, { replace: true });
  }, [loadPage]);

  const reload = useCallback(() => {
    setError(null);
    return loadPage(1, { replace: true });
  }, [loadPage]);

  const loadMore = useCallback(async () => {
    setIsLoadingMore(true);
    await loadPage(page + 1, { replace: false });
    setIsLoadingMore(false);
  }, [loadPage, page]);

  // Mark one as read: change the screen first, then tell the server.
  const markRead = useCallback(
    async (id) => {
      setItems((previous) =>
        previous?.map((n) =>
          notificationInfo(n).id === id ? { ...n, isRead: true, read: true } : n,
        ),
      );
      try {
        await notificationService.markAsRead(id);
      } finally {
        refreshUnread();
      }
    },
    [refreshUnread],
  );

  const markAllRead = useCallback(async () => {
    setItems((previous) =>
      previous?.map((n) => ({ ...n, isRead: true, read: true })),
    );
    try {
      await notificationService.markAllAsRead();
    } finally {
      refreshUnread();
    }
  }, [refreshUnread]);

  return {
    items,
    isLoading: items === null && !error,
    isLoadingMore,
    hasMore,
    error,
    reload,
    loadMore,
    markRead,
    markAllRead,
  };
}
