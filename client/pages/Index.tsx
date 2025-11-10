import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import {
  Users,
  UserCheck,
  BookOpen,
  CheckCircle2,
  Award,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

const attendanceData = [
  { day: "Sen", hadir: 45, izin: 3, sakit: 2, terlambat: 5 },
  { day: "Sel", hadir: 48, izin: 2, sakit: 1, terlambat: 4 },
  { day: "Rab", hadir: 50, izin: 1, sakit: 2, terlambat: 2 },
  { day: "Kam", hadir: 49, izin: 2, sakit: 1, terlambat: 3 },
  { day: "Jum", hadir: 46, izin: 3, sakit: 3, terlambat: 3 },
];

const logbookData = [
  { week: "W1", submitted: 45, validated: 40, revision: 3 },
  { week: "W2", submitted: 48, validated: 45, revision: 2 },
  { week: "W3", submitted: 50, validated: 48, revision: 1 },
  { week: "W4", submitted: 49, validated: 47, revision: 2 },
];

const statsCards = [
  {
    label: "Total Mahasiswa Terdaftar",
    value: "128",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "Mahasiswa Aktif",
    value: "55",
    icon: UserCheck,
    color: "bg-green-100 text-green-600",
  },
  {
    label: "Logbook Hari Ini",
    value: "12",
    icon: BookOpen,
    color: "bg-purple-100 text-purple-600",
  },
  {
    label: "Sertifikat Terbit",
    value: "34",
    icon: Award,
    color: "bg-yellow-100 text-yellow-600",
  },
];

const notifications = [
  {
    type: "warning",
    title: "Pendaftar Baru",
    description: "Ada 3 pendaftar baru yang menunggu verifikasi",
    icon: AlertCircle,
  },
  {
    type: "info",
    title: "Logbook Belum Divalidasi",
    description: "15 logbook menunggu validasi dari admin",
    icon: BookOpen,
  },
  {
    type: "success",
    title: "Absensi Selesai",
    description: "Absensi hari ini telah ditutup pada pukul 07:30",
    icon: CheckCircle2,
  },
];

function BarChart({
  data,
}: {
  data: Array<{
    day: string;
    hadir: number;
    izin: number;
    sakit: number;
    terlambat: number;
  }>;
}) {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const maxValue = 60;
  const colors = {
    hadir: "#10b981",
    izin: "#3b82f6",
    sakit: "#f59e0b",
    terlambat: "#ef4444",
  };

  const handleBarHover = (day: string, e: React.MouseEvent) => {
    setHoveredDay(day);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTooltipPos({ x: rect.left, y: rect.top });
  };

  return (
    <div className="w-full h-80 flex flex-col">
      <div className="flex-1 flex items-end justify-around gap-2 pb-8 relative">
        {data.map((item, idx) => {
          const total = item.hadir + item.izin + item.sakit + item.terlambat;
          const isHovered = hoveredDay === item.day;

          return (
            <div
              key={idx}
              className="flex flex-col items-center flex-1 gap-2 group cursor-pointer"
              onMouseEnter={(e) => handleBarHover(item.day, e)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              <div className="relative h-48 w-full flex items-end justify-center gap-0.5">
                <div
                  style={{
                    height: `${(item.hadir / maxValue) * 100}%`,
                    backgroundColor: colors.hadir,
                    opacity: isHovered ? 1 : 0.7,
                  }}
                  className="flex-1 rounded-t-sm transition-opacity duration-200"
                  title={`Hadir: ${item.hadir}`}
                ></div>
                <div
                  style={{
                    height: `${(item.izin / maxValue) * 100}%`,
                    backgroundColor: colors.izin,
                    opacity: isHovered ? 1 : 0.7,
                  }}
                  className="flex-1 rounded-t-sm transition-opacity duration-200"
                  title={`Izin: ${item.izin}`}
                ></div>
                <div
                  style={{
                    height: `${(item.sakit / maxValue) * 100}%`,
                    backgroundColor: colors.sakit,
                    opacity: isHovered ? 1 : 0.7,
                  }}
                  className="flex-1 rounded-t-sm transition-opacity duration-200"
                  title={`Sakit: ${item.sakit}`}
                ></div>
                <div
                  style={{
                    height: `${(item.terlambat / maxValue) * 100}%`,
                    backgroundColor: colors.terlambat,
                    opacity: isHovered ? 1 : 0.7,
                  }}
                  className="flex-1 rounded-t-sm transition-opacity duration-200"
                  title={`Terlambat: ${item.terlambat}`}
                ></div>
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-200 ${
                  isHovered ? "text-gray-900 font-semibold" : "text-gray-600"
                }`}
              >
                {item.day}
              </span>
              {isHovered && (
                <div className="absolute bottom-full mb-2 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap pointer-events-none z-10">
                  Total: {total}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-6 text-xs mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.hadir }}
          ></div>
          <span className="text-gray-600">Hadir</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.izin }}
          ></div>
          <span className="text-gray-600">Izin</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.sakit }}
          ></div>
          <span className="text-gray-600">Sakit</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.terlambat }}
          ></div>
          <span className="text-gray-600">Terlambat</span>
        </div>
      </div>
    </div>
  );
}

function LineChart({
  data,
}: {
  data: Array<{
    week: string;
    submitted: number;
    validated: number;
    revision: number;
  }>;
}) {
  const [hoveredPoint, setHoveredPoint] = useState<{
    week: string;
    type: string;
  } | null>(null);
  const maxValue = 52;
  const colors = {
    submitted: "#d32f2f",
    validated: "#10b981",
    revision: "#f59e0b",
  };

  const getPoints = (key: keyof typeof colors) => {
    const width = 300;
    const height = 150;
    const points = data.map((item, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - (item[key] / maxValue) * height;
      return `${x},${y}`;
    });
    return points.join(" ");
  };

  const getPointCoords = (key: keyof typeof colors, idx: number) => {
    const width = 300;
    const height = 150;
    const x = (idx / (data.length - 1)) * width;
    const y = height - (data[idx][key] / maxValue) * height;
    return { x, y };
  };

  return (
    <div className="w-full h-80 flex flex-col">
      <svg
        viewBox="0 0 300 200"
        className="w-full flex-1"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="grid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#e5e7eb" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line
          x1="0"
          y1="150"
          x2="300"
          y2="150"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="100"
          x2="300"
          y2="100"
          stroke="#e5e7eb"
          strokeWidth="0.5"
          strokeDasharray="2"
        />
        <line
          x1="0"
          y1="50"
          x2="300"
          y2="50"
          stroke="#e5e7eb"
          strokeWidth="0.5"
          strokeDasharray="2"
        />

        <polyline
          points={getPoints("submitted")}
          fill="none"
          stroke={colors.submitted}
          strokeWidth="2"
          opacity={
            hoveredPoint?.type && hoveredPoint.type !== "submitted" ? 0.3 : 1
          }
          className="transition-opacity duration-200"
        />
        <polyline
          points={getPoints("validated")}
          fill="none"
          stroke={colors.validated}
          strokeWidth="2"
          opacity={
            hoveredPoint?.type && hoveredPoint.type !== "validated" ? 0.3 : 1
          }
          className="transition-opacity duration-200"
        />
        <polyline
          points={getPoints("revision")}
          fill="none"
          stroke={colors.revision}
          strokeWidth="2"
          opacity={
            hoveredPoint?.type && hoveredPoint.type !== "revision" ? 0.3 : 1
          }
          className="transition-opacity duration-200"
        />

        {data.map((item, idx) => {
          const coords = getPointCoords("submitted", idx);
          const isHovered =
            hoveredPoint?.week === item.week &&
            hoveredPoint?.type === "submitted";
          return (
            <circle
              key={`submitted-${idx}`}
              cx={coords.x}
              cy={coords.y}
              r={isHovered ? 5 : 3}
              fill={colors.submitted}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() =>
                setHoveredPoint({ week: item.week, type: "submitted" })
              }
              onMouseLeave={() => setHoveredPoint(null)}
              style={{
                filter: isHovered ? "drop-shadow(0 0 3px rgba(0,0,0,0.3))" : "",
              }}
            >
              <title>{`${item.week} - Terkirim: ${item.submitted}`}</title>
            </circle>
          );
        })}
        {data.map((item, idx) => {
          const coords = getPointCoords("validated", idx);
          const isHovered =
            hoveredPoint?.week === item.week &&
            hoveredPoint?.type === "validated";
          return (
            <circle
              key={`validated-${idx}`}
              cx={coords.x}
              cy={coords.y}
              r={isHovered ? 5 : 3}
              fill={colors.validated}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() =>
                setHoveredPoint({ week: item.week, type: "validated" })
              }
              onMouseLeave={() => setHoveredPoint(null)}
              style={{
                filter: isHovered ? "drop-shadow(0 0 3px rgba(0,0,0,0.3))" : "",
              }}
            >
              <title>{`${item.week} - Tervalidasi: ${item.validated}`}</title>
            </circle>
          );
        })}
        {data.map((item, idx) => {
          const coords = getPointCoords("revision", idx);
          const isHovered =
            hoveredPoint?.week === item.week &&
            hoveredPoint?.type === "revision";
          return (
            <circle
              key={`revision-${idx}`}
              cx={coords.x}
              cy={coords.y}
              r={isHovered ? 5 : 3}
              fill={colors.revision}
              className="cursor-pointer transition-all duration-200"
              onMouseEnter={() =>
                setHoveredPoint({ week: item.week, type: "revision" })
              }
              onMouseLeave={() => setHoveredPoint(null)}
              style={{
                filter: isHovered ? "drop-shadow(0 0 3px rgba(0,0,0,0.3))" : "",
              }}
            >
              <title>{`${item.week} - Revisi: ${item.revision}`}</title>
            </circle>
          );
        })}
      </svg>

      <div className="flex items-center gap-6 text-xs mt-4 pt-4 border-t border-gray-200">
        <div
          className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity"
          onMouseEnter={() => setHoveredPoint({ week: "", type: "submitted" })}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.submitted }}
          ></div>
          <span className="text-gray-600">Terkirim</span>
        </div>
        <div
          className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity"
          onMouseEnter={() => setHoveredPoint({ week: "", type: "validated" })}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.validated }}
          ></div>
          <span className="text-gray-600">Tervalidasi</span>
        </div>
        <div
          className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity"
          onMouseEnter={() => setHoveredPoint({ week: "", type: "revision" })}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: colors.revision }}
          ></div>
          <span className="text-gray-600">Revisi</span>
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Utama</h1>
          <p className="text-gray-600 mt-2">
            Selamat datang, Admin! Berikut ringkasan aktivitas magang hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 border-0 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Statistik Kehadiran Mingguan
            </h2>
            <BarChart data={attendanceData} />
          </Card>

          <Card className="p-6 border-0 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Status Logbook Mingguan
            </h2>
            <LineChart data={logbookData} />
          </Card>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Notifikasi Penting
          </h2>
          <div className="space-y-3">
            {notifications.map((notif, idx) => {
              const Icon = notif.icon;
              const bgColor =
                notif.type === "warning"
                  ? "bg-yellow-50 border-yellow-200"
                  : notif.type === "success"
                    ? "bg-green-50 border-green-200"
                    : "bg-blue-50 border-blue-200";

              const iconColor =
                notif.type === "warning"
                  ? "text-yellow-600"
                  : notif.type === "success"
                    ? "text-green-600"
                    : "text-blue-600";

              return (
                <div
                  key={idx}
                  className={`flex gap-4 p-4 rounded-lg border ${bgColor}`}
                >
                  <Icon
                    className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {notif.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {notif.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-0 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Status Absensi Hari Ini
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">45</p>
              <p className="text-sm text-gray-600 mt-1">Hadir</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">3</p>
              <p className="text-sm text-gray-600 mt-1">Izin</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">2</p>
              <p className="text-sm text-gray-600 mt-1">Sakit</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">5</p>
              <p className="text-sm text-gray-600 mt-1">Terlambat</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-600">10</p>
              <p className="text-sm text-gray-600 mt-1">Belum Absen</p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
