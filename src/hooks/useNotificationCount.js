import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function useNotificationCount() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotificationCount must be used inside <NotificationProvider>",
    );
  }
  return context;
}
