import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Users,
  UserCheck,
  Clock,
  BookOpen,
  Award,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  submenu?: NavItem[];
}

const navItems: NavItem[] = [
  {
    label: "Dashboard Utama",
    href: "/",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    label: "Data Pendaftaran",
    href: "/pendaftaran",
    icon: <FileText className="w-5 h-5" />,
  },
  {
    label: "Data Mahasiswa Aktif",
    href: "/mahasiswa-aktif",
    icon: <Users className="w-5 h-5" />,
  },
  {
    label: "Data PIC",
    href: "/pic",
    icon: <UserCheck className="w-5 h-5" />,
  },
  {
    label: "Absensi Mahasiswa",
    href: "/absensi",
    icon: <Clock className="w-5 h-5" />,
  },
  {
    label: "Logbook Mahasiswa",
    href: "/logbook",
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    label: "Penilaian & Sertifikat",
    href: "/penilaian-sertifikat",
    icon: <Award className="w-5 h-5" />,
  },
  {
    label: "Pengumuman & Konten",
    href: "/pengumuman",
    icon: <Bell className="w-5 h-5" />,
  },
  {
    label: "Pengaturan Sistem",
    href: "/pengaturan",
    icon: <Settings className="w-5 h-5" />,
  },
];

export function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40",
        isCollapsed ? "w-20" : "w-64",
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className={cn("transition-all", isCollapsed && "hidden")}>
              <h1 className="text-lg font-bold text-red-600">Magang</h1>
              <p className="text-xs text-gray-500">Dinas Pendidikan</p>
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 hover:bg-gray-100 rounded-md"
            >
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-gray-600 transition-transform",
                  isCollapsed && "rotate-90",
                )}
              />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href || "#"}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium",
                location.pathname === item.href
                  ? "bg-red-600 text-white"
                  : "text-gray-700 hover:bg-gray-100",
              )}
            >
              {item.icon}
              <span className={cn(isCollapsed && "hidden")}>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-gray-200">
          <button
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 w-full transition-colors text-sm font-medium",
            )}
          >
            <LogOut className="w-5 h-5" />
            <span className={cn(isCollapsed && "hidden")}>Keluar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
