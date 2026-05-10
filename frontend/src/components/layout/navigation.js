import {
  Bell,
  BookOpen,
  BriefcaseBusiness,
  LayoutDashboard,
  BarChart3,
  Trophy,
  UserRound,
} from "lucide-react";

const baseNavigationItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
    description: "Overview and learning pulse",
  },
  {
    name: "Courses",
    icon: BookOpen,
    path: "/courses",
    description: "Catalog and lesson tracking",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    path: "/analytics",
    description: "Performance and insights",
  },
  {
    name: "Notifications",
    icon: Bell,
    path: "/notifications",
    description: "Alerts and activity feed",
  },
  {
    name: "Leaderboard",
    icon: Trophy,
    path: "/leaderboard",
    description: "Competitive learner ranking",
    mobile: false,
  },
  {
    name: "Profile",
    icon: UserRound,
    path: "/profile",
    description: "Achievements and personal stats",
  },
];

const managementItem = {
  name: "Workspace",
  icon: BriefcaseBusiness,
  path: "/workspace",
  description: "Admin and teacher operations",
};

export const getNavigationItems = (role) =>
  role === "TEACHER" || role === "ADMIN"
    ? [
        ...baseNavigationItems.slice(0, 3),
        managementItem,
        ...baseNavigationItems.slice(3),
      ]
    : baseNavigationItems;
