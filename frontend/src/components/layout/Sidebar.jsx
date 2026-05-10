import {
  GraduationCap,
  LogOut,
  Sparkles,
} from "lucide-react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { NavLink } from "react-router-dom";
import Button from "../common/Button";
import { logout } from "../../features/auth/authSlice";
import { getNavigationItems } from "./navigation";

const Sidebar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { notifications } = useSelector(
    (state) => state.analytics
  );
  const navigationItems = getNavigationItems(
    user?.role
  );
  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="sticky top-3 hidden h-[calc(100vh-1.5rem)] w-[296px] shrink-0 lg:flex">
      <div className="app-surface-strong glass-outline flex w-full flex-col rounded-[32px] p-5">
        <div className="mb-10">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-400/25 to-violet-400/25 text-blue-100">
            <GraduationCap className="h-7 w-7" />
          </div>

          <h1 className="text-3xl font-bold">
            ScholarOS
          </h1>

          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
            Modern student intelligence platform with premium analytics, responsive workflows, and AI-inspired polish.
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isNotificationItem =
              item.name === "Notifications";

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-sm font-medium transition duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500/20 via-blue-500/10 to-violet-500/20 text-white ring-1 ring-blue-400/30"
                      : "text-[var(--text-secondary)] hover:bg-white/6 hover:text-white"
                  }`
                }
              >
                <div className="flex items-center gap-4">
                  <Icon className="h-5 w-5" />
                  <div>
                    <span>{item.name}</span>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)] transition group-hover:text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {isNotificationItem &&
                unreadCount ? (
                  <span className="flex min-w-6 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-2 py-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="app-panel mt-8 rounded-[28px] p-4">
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-violet-400 font-bold text-slate-950">
              {initials || "ST"}
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-semibold">
                {user?.name || "Student User"}
              </h3>

              <p className="truncate text-sm text-[var(--text-muted)]">
                {user?.role || "STUDENT"}
              </p>
            </div>
          </div>

          <div className="mb-4 rounded-2xl border border-violet-400/15 bg-violet-400/10 p-3 text-sm text-violet-100">
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <Sparkles className="h-4 w-4" />
              Focus mode
            </div>
            Keep your streak alive with one lesson, one quiz, and one analytics review each day.
          </div>

          <Button
            variant="secondary"
            size="md"
            className="border-white/10"
            onClick={() => dispatch(logout())}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
