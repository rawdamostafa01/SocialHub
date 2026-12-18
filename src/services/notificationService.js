import api from "./api";

export async function getNotifications({ page = 1, limit = 10 } = {}) {
  const { data } = await api.get("/notifications", {
    params: { unread: false, page, limit },
  });
  const result = data.data?.notifications ?? data.data ?? data.notifications;
  return Array.isArray(result) ? result : [];
}

export async function getUnreadCount() {
  const { data } = await api.get("/notifications/unread-count");
  const result = data.data ?? data;
  if (typeof result === "number") return result;
  return Number(result?.unreadCount ?? result?.count ?? result?.unread ?? 0);
}

export async function markAsRead(id) {
  const { data } = await api.patch(`/notifications/${id}/read`);
  return data;
}

export async function markAllAsRead() {
  const { data } = await api.patch("/notifications/read-all");
  return data;
}
