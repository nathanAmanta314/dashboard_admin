import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Eye, Download, Upload } from "lucide-react";
import { useState } from "react";

interface AdminAccount {
  id: string;
  nama: string;
  email: string;
  role: string;
  status: "aktif" | "nonaktif";
}

const mockAdmins: AdminAccount[] = [
  {
    id: "1",
    nama: "Ibu Dewi Lestari",
    email: "dewi@pendidikan.go.id",
    role: "Admin Utama",
    status: "aktif",
  },
  {
    id: "2",
    nama: "Bapak Ahmad Wijaya",
    email: "ahmad@pendidikan.go.id",
    role: "Admin Absensi",
    status: "aktif",
  },
  {
    id: "3",
    nama: "Ibu Siti Nurhaliza",
    email: "siti@pendidikan.go.id",
    role: "Admin Logbook",
    status: "aktif",
  },
];

export default function Pengaturan() {
  const [activeTab, setActiveTab] = useState("admin");
  const [admins, setAdmins] = useState(mockAdmins);

  const toggleAdminStatus = (id: string) => {
    setAdmins(
      admins.map((admin) =>
        admin.id === id
          ? {
              ...admin,
              status: admin.status === "aktif" ? "nonaktif" : "aktif",
            }
          : admin,
      ),
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Pengaturan Sistem
          </h1>
          <p className="text-gray-600 mt-2">
            Kelola konfigurasi sistem, akun admin, dan data backup
          </p>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex gap-6">
            {[
              { id: "admin", label: "Akun Admin" },
              { id: "role", label: "Role & Hak Akses" },
              { id: "waktu", label: "Pengaturan Waktu" },
              { id: "backup", label: "Backup & Restore" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-red-600 text-red-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "admin" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Daftar Akun Admin
                </h2>
                <Button className="bg-red-600 hover:bg-red-700 text-white gap-2">
                  <Plus className="w-4 h-4" />
                  Tambah Admin
                </Button>
              </div>

              <div className="space-y-3">
                {admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {admin.nama}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {admin.email}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Role: {admin.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          admin.status === "aktif"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {admin.status === "aktif" ? "Aktif" : "Non-Aktif"}
                      </div>
                      <div className="flex gap-2">
                        <button
                          className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => toggleAdminStatus(admin.id)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title={
                            admin.status === "aktif"
                              ? "Nonaktifkan"
                              : "Aktifkan"
                          }
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "role" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Role & Hak Akses
              </h2>

              <div className="space-y-4">
                {[
                  {
                    role: "Admin Utama",
                    desc: "Akses penuh ke semua menu dan fitur",
                  },
                  {
                    role: "Admin Absensi",
                    desc: "Mengelola absensi dan jadwal absensi",
                  },
                  {
                    role: "Admin Logbook",
                    desc: "Mengelola dan validasi logbook mahasiswa",
                  },
                  {
                    role: "Admin Sertifikat",
                    desc: "Mengelola penilaian dan sertifikat",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.role}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                    </div>
                    <button className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                      <Edit className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "waktu" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Pengaturan Waktu Sistem
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zona Waktu
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600">
                    <option>WIB (Asia/Jakarta)</option>
                    <option>WITA (Asia/Makassar)</option>
                    <option>WIT (Asia/Jayapura)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jam Kerja Mulai
                    </label>
                    <input
                      type="time"
                      defaultValue="07:00"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jam Kerja Selesai
                    </label>
                    <input
                      type="time"
                      defaultValue="16:00"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Simpan Pengaturan
                </Button>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "backup" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Backup & Restore Database
              </h2>

              <div className="space-y-6">
                <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Backup Database
                  </h3>
                  <p className="text-sm text-blue-700 mb-4">
                    Buat salinan cadangan dari seluruh database sistem untuk
                    keamanan data
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                    <Download className="w-4 h-4" />
                    Backup Sekarang
                  </Button>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Backup Terakhir
                  </h3>
                  <div className="space-y-2">
                    {[
                      {
                        date: "15/01/2025 22:00",
                        size: "245 MB",
                      },
                      {
                        date: "14/01/2025 22:00",
                        size: "238 MB",
                      },
                      {
                        date: "13/01/2025 22:00",
                        size: "235 MB",
                      },
                    ].map((backup, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900">
                            {backup.date}
                          </p>
                          <p className="text-sm text-gray-600">
                            Size: {backup.size}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Download className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <Upload className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
