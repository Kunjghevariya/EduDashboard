import {
  Bell,
  LogOut,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const UserMenu = ({
  user,
  onLogout,
}) => {
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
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
      className="app-surface-strong glass-outline absolute right-0 top-[calc(100%+0.75rem)] z-50 w-72 rounded-[28px] p-4"
    >
      <div className="app-panel rounded-[24px] p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-violet-400 font-bold text-slate-950">
            {initials || "ST"}
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {user?.name || "Student User"}
            </p>
            <p className="truncate text-sm text-[var(--text-muted)]">
              {user?.email || "student@example.com"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Link
          to="/profile"
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/6 hover:text-[var(--text)]"
        >
          <UserRound className="h-4.5 w-4.5" />
          Profile
        </Link>

        <Link
          to="/notifications"
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/6 hover:text-[var(--text)]"
        >
          <Bell className="h-4.5 w-4.5" />
          Notifications
        </Link>

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/6 hover:text-[var(--text)]"
        >
          <LogOut className="h-4.5 w-4.5" />
          Sign out
        </button>
      </div>
    </motion.div>
  );
};

export default UserMenu;
