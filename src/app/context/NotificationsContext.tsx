import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { TranslationKey } from "../data/translations";

/* ----------------------------------------------------------------------------
 * NotificationsContext — single source of truth for header notifications.
 *
 * Lives once at the app root so every NotificationBell (in every view's
 * header) reads and writes the same list: marking something read in one
 * tab is reflected everywhere.
 * ------------------------------------------------------------------------- */

export type NotificationType = "high" | "warning" | "info" | "report";

export interface AppNotification {
  id: number;
  type: NotificationType;
  /** Translation-dictionary key for the title — translated at render time. */
  titleKey: TranslationKey;
  /** Translation-dictionary key for the description. */
  descKey: TranslationKey;
  /** Translation-dictionary key for the relative-time label. */
  timeKey: TranslationKey;
  read: boolean;
}

// Example notifications — illustrative supply-chain events.
const INITIAL_NOTIFICATIONS: AppNotification[] = [
  { id: 1, type: "high",    titleKey: "notif.ex.hormuz.title", descKey: "notif.ex.hormuz.desc", timeKey: "notif.ex.time.12m",       read: false },
  { id: 2, type: "warning", titleKey: "notif.ex.rice.title",   descKey: "notif.ex.rice.desc",   timeKey: "notif.ex.time.1h",        read: false },
  { id: 3, type: "info",    titleKey: "notif.ex.wheat.title",  descKey: "notif.ex.wheat.desc",  timeKey: "notif.ex.time.3h",        read: false },
  { id: 4, type: "warning", titleKey: "notif.ex.redsea.title", descKey: "notif.ex.redsea.desc", timeKey: "notif.ex.time.yesterday", read: true  },
  { id: 5, type: "report",  titleKey: "notif.ex.report.title", descKey: "notif.ex.report.desc", timeKey: "notif.ex.time.2d",        read: true  },
];

interface NotificationsContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  markRead: (id: number) => void;
  markAllRead: () => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  const value = useMemo<NotificationsContextValue>(() => {
    return {
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
      markRead: (id) =>
        setNotifications((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n))),
      markAllRead: () => setNotifications((ns) => ns.map((n) => ({ ...n, read: true }))),
    };
  }, [notifications]);

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

/** Access the shared notification state. Must be used under NotificationsProvider. */
export function useNotifications(): NotificationsContextValue {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used within a NotificationsProvider");
  return ctx;
}
