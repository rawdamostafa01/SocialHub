// The API's notification object is read in ONE place only.
// If a field name is different in your real response, fix it here.

const DESCRIPTIONS = [
  ["like", "liked your post"],
  ["reply", "replied to your comment"],
  ["comment", "commented on your post"],
  ["follow", "started following you"],
  ["share", "shared your post"],
];

function describe(type) {
  const value = String(type ?? "").toLowerCase();
  const match = DESCRIPTIONS.find(([key]) => value.includes(key));
  return match ? match[1] : "sent you a notification";
}

const idOf = (value) => (value && typeof value === "object" ? value._id : value);

export default function notificationInfo(notification) {
  const actor =
    notification.sender ??
    notification.actor ??
    notification.user ??
    notification.from ??
    {};
  const actorName = actor.name ?? "Someone";

  return {
    id: notification._id ?? notification.id,
    isRead: Boolean(notification.isRead ?? notification.read),
    actor,
    text:
      notification.message ??
      notification.text ??
      `${actorName} ${describe(notification.type)}`,
    postId:
      idOf(notification.post) ??
      idOf(notification.entity) ??
      notification.postId ??
      notification.entityId ??
      null,
    createdAt: notification.createdAt,
  };
}
