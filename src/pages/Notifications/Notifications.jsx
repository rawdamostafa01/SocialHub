import { useNavigate } from "react-router";
import { faCheckDouble } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Navbar from "../../components/layout/Navbar";
import useNotifications from "../../hooks/useNotifications";
import useNotificationCount from "../../hooks/useNotificationCount";
import notificationInfo from "../../utils/notificationInfo";
import timeAgo from "../../utils/timeAgo";

export default function Notifications() {
  const navigate = useNavigate();
  const { unreadCount } = useNotificationCount();
  const {
    items,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    reload,
    loadMore,
    markRead,
    markAllRead,
  } = useNotifications();

  function handleOpen(info) {
    if (!info.isRead) markRead(info.id);
    if (info.postId) navigate(`/post/${info.postId}`);
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-xl space-y-4 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-500">Notifications</h1>
          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="cursor-pointer text-sm text-blue-500 hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline"
          >
            <FontAwesomeIcon icon={faCheckDouble} className="mr-1" />
            Mark all as read
          </button>
        </div>

        {isLoading && (
          <div className="space-y-2" aria-label="Loading notifications">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse items-center gap-3 rounded-2xl bg-white p-4 shadow"
              >
                <div className="size-12 rounded-full bg-gray-200" />
                <div className="grow space-y-2">
                  <div className="h-3 w-3/4 rounded bg-gray-200" />
                  <div className="h-2.5 w-1/4 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-2xl bg-white p-6 text-center shadow">
            <p className="mb-3 text-red-500">{error}</p>
            <button
              onClick={reload}
              className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Try again
            </button>
          </div>
        )}

        {items && items.length === 0 && (
          <p className="rounded-2xl bg-white p-6 text-center shadow">
            You have no notifications yet.
          </p>
        )}

        {items && items.length > 0 && (
          <ul className="space-y-2">
            {items.map((notification) => {
              const info = notificationInfo(notification);
              return (
                <li key={info.id}>
                  <button
                    onClick={() => handleOpen(info)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl p-4 text-left shadow transition-colors hover:bg-gray-50 ${
                      info.isRead ? "bg-white" : "bg-blue-50"
                    }`}
                  >
                    <img
                      className="size-12 shrink-0 rounded-full object-cover"
                      src={info.actor.photo || "/avatar-placeholder.svg"}
                      alt={info.actor.name || "User"}
                      loading="lazy"
                    />
                    <div className="min-w-0 grow">
                      <p className={info.isRead ? "" : "font-semibold"}>
                        {info.text}
                      </p>
                      <p className="text-sm text-gray-500">
                        {timeAgo(info.createdAt)}
                      </p>
                    </div>
                    {!info.isRead && (
                      <span
                        className="size-3 shrink-0 rounded-full bg-blue-500"
                        aria-label="Unread"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {items && hasMore && (
          <button
            onClick={loadMore}
            disabled={isLoadingMore}
            className="mx-auto block cursor-pointer rounded-lg bg-white px-6 py-2 shadow hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoadingMore ? "Loading..." : "Load more"}
          </button>
        )}
      </main>
    </>
  );
}
