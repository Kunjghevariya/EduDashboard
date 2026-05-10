import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { getNavigationItems } from "./navigation";

const MobileSidebar = () => {
  const { user } = useSelector(
    (state) => state.auth
  );
  const { notifications } = useSelector(
    (state) => state.analytics
  );
  const navigationItems = getNavigationItems(
    user?.role
  );
  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;
  const mobileItems = navigationItems.filter(
    (item) => item.mobile !== false
  );

  return (
    <div className="fixed inset-x-0 bottom-3 z-50 px-3 lg:hidden">
      <div className="app-surface-strong glass-outline mx-auto flex max-w-md items-center justify-between rounded-[28px] px-2 py-2">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          const isNotificationItem =
            item.name === "Notifications";

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative flex min-w-[52px] flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  isActive
                    ? "bg-blue-500/12 text-blue-100"
                    : "text-[var(--text-muted)]"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
              {isNotificationItem &&
              unreadCount ? (
                <span className="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-1 text-[9px] font-bold text-white">
                  {unreadCount}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default MobileSidebar;
