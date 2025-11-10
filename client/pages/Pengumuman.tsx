import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface PengumumanItem {
  id: string;
  judul: string;
  isi: string;
  tanggal: string;
  status: "tayang" | "draft";
}

interface KontenHalamam {
  id: string;
  title: string;
  description: string;
  content: string;
}

const initialData: PengumumanItem[] = [
  {
    id: "1",
    judul: "Jadwal Rapat Koordinasi Magang",
    isi: "Rapat koordinasi akan dilaksanakan pada Jumat, 17 Januari 2025 pukul 10:00 WIB di ruang meeting lantai 2.",
    tanggal: "16/01/2025",
    status: "tayang",
  },
  {
    id: "2",
    judul: "Pengumuman Hari Libur Nasional",
    isi: "Dinas Pendidikan Kabupaten Banyumas akan libur pada 28-30 Januari 2025 sesuai dengan hari libur nasional Tahun Baru Imlek.",
    tanggal: "10/01/2025",
    status: "tayang",
  },
  {
    id: "3",
    judul: "Update Sistem Absensi",
    isi: "Sistem absensi telah diperbarui dengan fitur baru. Mahasiswa bisa melakukan absensi melalui aplikasi mobile mulai Senin depan.",
    tanggal: "15/01/2025",
    status: "draft",
  },
];

const initialKonten: KontenHalamam[] = [
  {
    id: "1",
    title: "Informasi Slot Magang",
    description: "Edit informasi tentang slot magang yang tersedia",
    content:
      "Dinas Pendidikan Kabupaten Banyumas menyediakan 100 slot magang untuk mahasiswa tahun akademik 2024-2025 di berbagai bidang meliputi Sapras, PGTK, Umum, Kurikulum, dan GTK. Persyaratan: mahasiswa aktif terdaftar di universitas, minimal semester 6, dan memiliki IPK minimal 3.0.",
  },
  {
    id: "2",
    title: "Panduan Pendaftaran",
    description: "Edit panduan lengkap untuk proses pendaftaran",
    content:
      "Panduan Pendaftaran Magang:\n1. Daftar melalui portal ini dengan melengkapi data pribadi\n2. Upload dokumen: CV, transkrip nilai, dan surat rekomendasi\n3. Pilih bidang magang yang diinginkan\n4. Tunggu verifikasi dari admin (maksimal 2x24 jam)\n5. Jika diterima, ikuti pengarahan sebelum mulai magang",
  },
  {
    id: "3",
    title: "Informasi Umum Dinas",
    description: "Edit informasi umum tentang Dinas Pendidikan Banyumas",
    content:
      "Dinas Pendidikan Kabupaten Banyumas adalah instansi pemerintah yang bertanggung jawab atas pendidikan di Kabupaten Banyumas. Visi kami adalah mewujudkan pendidikan berkualitas yang menghasilkan generasi unggul. Misi kami meliputi: peningkatan kualitas SDM, pengembangan infrastruktur pendidikan, dan pemberdayaan guru dan pendidik.",
  },
];

export default function Pengumuman() {
  const [data, setData] = useState(initialData);
  const [konten, setKonten] = useState(initialKonten);
  const [activeTab, setActiveTab] = useState("pengumuman");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [editKontenModalOpen, setEditKontenModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PengumumanItem | null>(null);
  const [selectedKonten, setSelectedKonten] = useState<KontenHalamam | null>(
    null,
  );

  // Form state
  const [formData, setFormData] = useState({
    judul: "",
    isi: "",
    status: "draft" as const,
  });

  // Konten form state
  const [kontenFormData, setKontenFormData] = useState({
    content: "",
  });

  const applyStatusFilter = (status: string) => {
    setStatusFilter(status);
    if (status === "Semua") {
      setFilteredData(data);
    } else {
      setFilteredData(
        data.filter((item) => item.status === status.toLowerCase()),
      );
    }
  };

  const handleStatusFilter = (status: string) => {
    applyStatusFilter(status);
  };

  const openAddModal = () => {
    setFormData({ judul: "", isi: "", status: "draft" });
    setSelectedItem(null);
    setAddModalOpen(true);
  };

  const openEditModal = (item: PengumumanItem) => {
    setSelectedItem(item);
    setFormData({
      judul: item.judul,
      isi: item.isi,
      status: item.status,
    });
    setEditModalOpen(true);
  };

  const openDetailModal = (item: PengumumanItem) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const handleAddPengumuman = () => {
    if (!formData.judul || !formData.isi) {
      toast.error("Harap isi semua field");
      return;
    }

    const newItem: PengumumanItem = {
      id: (Math.max(...data.map((d) => parseInt(d.id)), 0) + 1).toString(),
      judul: formData.judul,
      isi: formData.isi,
      tanggal: new Date().toLocaleDateString("id-ID"),
      status: formData.status,
    };

    setData([...data, newItem]);
    applyStatusFilter(statusFilter);
    toast.success(`✓ Pengumuman "${newItem.judul}" berhasil dibuat`);
    setAddModalOpen(false);
  };

  const handleEditPengumuman = () => {
    if (!formData.judul || !formData.isi) {
      toast.error("Harap isi semua field");
      return;
    }

    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              judul: formData.judul,
              isi: formData.isi,
              status: formData.status,
            }
          : item,
      );
      setData(updated);
      applyStatusFilter(statusFilter);
      toast.success(`✓ Pengumuman "${formData.judul}" berhasil diperbarui`);
      setEditModalOpen(false);
    }
  };

  const handleDeletePengumuman = (id: string, judul: string) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    applyStatusFilter(statusFilter);
    toast.success(`✓ Pengumuman "${judul}" berhasil dihapus`);
  };

  const handlePublish = (item: PengumumanItem) => {
    const updated = data.map((i) =>
      i.id === item.id ? { ...i, status: "tayang" as const } : i,
    );
    setData(updated);
    applyStatusFilter(statusFilter);
    toast.success(`✓ Pengumuman "${item.judul}" berhasil dipublikasikan`);
  };

  const openEditKontenModal = (item: KontenHalamam) => {
    setSelectedKonten(item);
    setKontenFormData({ content: item.content });
    setEditKontenModalOpen(true);
  };

  const handleEditKonten = () => {
    if (!kontenFormData.content) {
      toast.error("Harap isi konten halaman");
      return;
    }

    if (selectedKonten) {
      const updated = konten.map((item) =>
        item.id === selectedKonten.id
          ? { ...item, content: kontenFormData.content }
          : item,
      );
      setKonten(updated);
      toast.success(`✓ Konten "${selectedKonten.title}" berhasil diperbarui`);
      setEditKontenModalOpen(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Pengumuman & Konten
            </h1>
            <p className="text-gray-600 mt-2">
              Kelola pengumuman dan konten halaman website
            </p>
          </div>
          {activeTab === "pengumuman" && (
            <Button
              onClick={openAddModal}
              className="bg-red-600 hover:bg-red-700 text-white gap-2"
            >
              <Plus className="w-4 h-4" />
              Buat Pengumuman
            </Button>
          )}
        </div>

        <div className="border-b border-gray-200">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab("pengumuman")}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === "pengumuman"
                  ? "border-red-600 text-red-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Pengumuman
            </button>
            <button
              onClick={() => setActiveTab("konten")}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === "konten"
                  ? "border-red-600 text-red-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Konten Halaman
            </button>
          </div>
        </div>

        {activeTab === "pengumuman" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Tayang", "Draft", "Semua"].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusFilter(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        statusFilter === status
                          ? "bg-red-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredData.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">Tidak ada pengumuman</p>
                  </div>
                ) : (
                  filteredData.map((item) => (
                    <Card
                      key={item.id}
                      className="p-6 border border-gray-200 shadow-none hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {item.judul}
                            </h3>
                            <Badge
                              className={
                                item.status === "tayang"
                                  ? "bg-green-200 text-green-700"
                                  : "bg-yellow-200 text-yellow-700"
                              }
                            >
                              {item.status === "tayang" ? "Tayang" : "Draft"}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-3 line-clamp-2">
                            {item.isi}
                          </p>
                          <p className="text-sm text-gray-500">
                            Dibuat: {item.tanggal}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => openDetailModal(item)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          {item.status === "draft" && (
                            <button
                              onClick={() => handlePublish(item)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Publikasikan"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          )}
                          <button
                            onClick={() =>
                              handleDeletePengumuman(item.id, item.judul)
                            }
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "konten" && (
          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <div className="space-y-6">
                {konten.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {item.description}
                      </p>
                    </div>
                    <button
                      onClick={() => openEditKontenModal(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={selectedItem?.judul || "Detail Pengumuman"}
        submitLabel="Tutup"
        onSubmit={() => setDetailModalOpen(false)}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tanggal</p>
              <p className="text-gray-900">{selectedItem.tanggal}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <Badge
                className={
                  selectedItem.status === "tayang"
                    ? "bg-green-200 text-green-700"
                    : "bg-yellow-200 text-yellow-700"
                }
              >
                {selectedItem.status === "tayang" ? "Tayang" : "Draft"}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Isi</p>
              <p className="text-gray-700 leading-relaxed">
                {selectedItem.isi}
              </p>
            </div>
          </div>
        )}
      </FormModal>

      {/* Add/Edit Modal */}
      <FormModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        title="Buat Pengumuman Baru"
        submitLabel="Buat"
        onSubmit={handleAddPengumuman}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Judul Pengumuman *
            </label>
            <input
              type="text"
              value={formData.judul}
              onChange={(e) =>
                setFormData({ ...formData, judul: e.target.value })
              }
              placeholder="Masukkan judul pengumuman"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Isi Pengumuman *
            </label>
            <textarea
              value={formData.isi}
              onChange={(e) =>
                setFormData({ ...formData, isi: e.target.value })
              }
              placeholder="Masukkan isi pengumuman"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={5}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as "draft" | "tayang",
                })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            >
              <option value="draft">Draft</option>
              <option value="tayang">Tayang</option>
            </select>
          </div>
        </div>
      </FormModal>

      {/* Edit Modal */}
      <FormModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        title={`Edit: ${selectedItem?.judul}`}
        submitLabel="Simpan Perubahan"
        onSubmit={handleEditPengumuman}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Judul Pengumuman *
            </label>
            <input
              type="text"
              value={formData.judul}
              onChange={(e) =>
                setFormData({ ...formData, judul: e.target.value })
              }
              placeholder="Masukkan judul pengumuman"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Isi Pengumuman *
            </label>
            <textarea
              value={formData.isi}
              onChange={(e) =>
                setFormData({ ...formData, isi: e.target.value })
              }
              placeholder="Masukkan isi pengumuman"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={5}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as "draft" | "tayang",
                })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            >
              <option value="draft">Draft</option>
              <option value="tayang">Tayang</option>
            </select>
          </div>
        </div>
      </FormModal>
    </Layout>
  );
}
