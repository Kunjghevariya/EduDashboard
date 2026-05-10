import {
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
  startTransition,
} from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  Bell,
  ChevronDown,
  Moon,
  Search,
  Sparkles,
  SunMedium,
} from "lucide-react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";
import toast from "react-hot-toast";
import useTheme from "../../hooks/useTheme";
import useSocket from "../../hooks/useSocket";
import Button from "../common/Button";
import {
  appendNotification,
  markNotificationsRead,
} from "../../features/analytics/analyticsSlice";
import { logout } from "../../features/auth/authSlice";
import { getDayGreeting } from "../../utils/dayGreeting";
import NotificationPanel from "./NotificationPanel";
import UserMenu from "./UserMenu";
import { getNavigationItems } from "./navigation";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const socket = useSocket();
  const { theme, toggleTheme } = useTheme();
  const { user } = useSelector((state) => state.auth);
  const { overview, notifications } = useSelector(
    (state) => state.analytics
  );
  const navigationItems = useMemo(
    () => getNavigationItems(user?.role),
    [user?.role]
  );
  const location = useLocation();
  const [searchQuery, setSearchQuery] =
    useState("");
  const [
    isSearchFocused,
    setIsSearchFocused,
  ] = useState(false);
  const [
    isNotificationOpen,
    setIsNotificationOpen,
  ] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] =
    useState(false);
  const deferredQuery =
    useDeferredValue(searchQuery);
  const activeItem = navigationItems.find((item) =>
    location.pathname.startsWith(item.path)
  );
  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  useEffect(() => {
    if (!user?.id) {
      return undefined;
    }

    socket.emit("register-user", user.id);

    const handleNotification = (payload) => {
      const liveNotification = {
        id:
          payload.id ||
          `live-${Date.now()}`,
        type: payload.type || "live",
        title:
          payload.title || "Live course update",
        message:
          payload.message ||
          "A new learning update is available.",
        timestamp:
          payload.timestamp ||
          new Date().toISOString(),
        link: payload.link,
        unread: true,
      };

      dispatch(
        appendNotification(liveNotification)
      );
      toast.success(liveNotification.message);
    };

    socket.on(
      "receive-notification",
      handleNotification
    );

    return () => {
      socket.off(
        "receive-notification",
        handleNotification
      );
    };
  }, [dispatch, socket, user?.id]);

  const suggestions = useMemo(() => {
    const query = deferredQuery.trim().toLowerCase();
    const routeSuggestions = navigationItems.map(
      (item) => ({
        id: item.path,
        title: item.name,
        description: item.description,
        path: item.path,
        type: "route",
      })
    );
    const courseSuggestions =
      overview?.courses?.map((course) => ({
        id: `course-${course.id}`,
        title: course.title,
        description: `${course.category} course`,
        path: `/courses/${course.id}`,
        type: "course",
      })) || [];

    const merged = [
      ...routeSuggestions,
      ...courseSuggestions,
    ];

    if (!query) {
      return merged.slice(0, 6);
    }

    return merged
      .filter((item) =>
        `${item.title} ${item.description}`
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 6);
  }, [
    deferredQuery,
    navigationItems,
    overview?.courses,
  ]);

  const greeting = getDayGreeting();

  return (
    <header className="sticky top-3 z-30 mb-4">
      <div className="app-surface-strong glass-outline flex flex-col gap-4 rounded-[28px] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">
            {activeItem?.name || "Workspace"}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold">
              {greeting},{" "}
              {user?.name?.split(" ")[0] ||
                "Learner"}{" "}
              👋
            </h2>

            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
              <Sparkles className="h-3.5 w-3.5" />
              AI learning mode
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <motion.div
              animate={{
                width: isSearchFocused
                  ? 420
                  : 340,
              }}
              className="hidden sm:block"
            />

            <div className="glass-outline relative flex min-w-0 items-center gap-3 rounded-2xl border border-[color:var(--border)] bg-white/5 px-4 py-3 sm:absolute sm:inset-0 sm:min-w-[340px]">
              <Search className="h-5 w-5 shrink-0 text-[var(--text-muted)]" />

              <input
                type="text"
                value={searchQuery}
                onFocus={() =>
                  setIsSearchFocused(true)
                }
                onBlur={() =>
                  window.setTimeout(
                    () => setIsSearchFocused(false),
                    120
                  )
                }
                onChange={(event) =>
                  startTransition(() => {
                    setSearchQuery(
                      event.target.value
                    );
                  })
                }
                placeholder="Search dashboards, courses, or profile"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
              />
            </div>

            <AnimatePresence>
              {isSearchFocused &&
              suggestions.length ? (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: 8,
                    scale: 0.98,
                  }}
                  className="app-surface-strong glass-outline absolute left-0 right-0 top-[calc(100%+0.75rem)] z-50 rounded-[24px] p-3"
                >
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() =>
                        navigate(item.path)
                      }
                      className="flex w-full items-start justify-between gap-4 rounded-2xl px-4 py-3 text-left transition hover:bg-white/6"
                    >
                      <div>
                        <p className="font-semibold">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>

                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        {item.type}
                      </span>
                    </button>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="secondary"
              size="icon"
              fullWidth={false}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="border-white/10"
            >
              {theme === "dark" ? (
                <SunMedium className="h-5 w-5 text-amber-300" />
              ) : (
                <Moon className="h-5 w-5 text-violet-500" />
              )}
            </Button>

            <div className="relative">
              <Button
                variant="secondary"
                size="icon"
                fullWidth={false}
                aria-label="Notifications"
                className="relative border-white/10"
                onClick={() => {
                  setIsNotificationOpen(
                    (current) => !current
                  );
                  setIsUserMenuOpen(false);
                  dispatch(
                    markNotificationsRead()
                  );
                }}
              >
                <Bell className="h-5 w-5" />
                {unreadCount ? (
                  <span className="animate-pulse-soft absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                ) : null}
              </Button>

              <AnimatePresence>
                {isNotificationOpen ? (
                  <NotificationPanel
                    notifications={
                      notifications
                    }
                  />
                ) : null}
              </AnimatePresence>
            </div>

            <div className="relative">
              <Button
                variant="secondary"
                size="md"
                fullWidth={false}
                className="gap-3 border-white/10 px-3"
                onClick={() => {
                  setIsUserMenuOpen(
                    (current) => !current
                  );
                  setIsNotificationOpen(false);
                }}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-violet-400 text-sm font-bold text-slate-950">
                  {user?.name
                    ?.split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase() || "ST"}
                </div>
                <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
              </Button>

              <AnimatePresence>
                {isUserMenuOpen ? (
                  <UserMenu
                    user={user}
                    onLogout={() =>
                      dispatch(logout())
                    }
                  />
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
