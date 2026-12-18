import { useCallback, useEffect, useMemo, useState } from "react";
import { NotificationContext } from "./NotificationContext";
import useAuth from "../hooks/useAuth";
import { getUnreadCount } from "../services/notificationService";

const POLL_EVERY_MS = 30_000;

// Keeps the unread-notifications number fresh for the whole app.
// It asks the server every 30 seconds and when the tab becomes visible again.
export default function NotificationProvider({ children }) {
  const { isLoggedIn } = useAuth();
  const [count, setCount] = useState(0);

  const refreshUnread = useCallback(async () => {
    try {
      setCount(await getUnreadCount());
    } catch {
      // ignore: the badge simply keeps its old value
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;

    refreshUnread();
    const timer = setInterval(refreshUnread, POLL_EVERY_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") refreshUnread();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [isLoggedIn, refreshUnread]);

  const value = useMemo(
    () => ({
      unreadCount: isLoggedIn ? count : 0,
      setUnreadCount: setCount,
      refreshUnread,
    }),
    [isLoggedIn, count, refreshUnread],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
