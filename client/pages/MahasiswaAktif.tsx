import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Search, Plus, Eye, Trash2, Edit } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface MahasiswaAktifData {
  id: string;
  nama: string;
  universitas: string;
  jurusan: string;
  bidang: string;
  lamaMagang: string;
  pic: string;
  statusAktif: "aktif" | "nonaktif";
  tanggalMulai: string;
}

const initialData: MahasiswaAktifData[] = [
  {
    id: "1",
    nama: "Budi Santoso",
    universitas: "Universitas Jenderal Soedirman",
    jurusan: "Pendidikan Teknik",
    bidang: "Sapras",
    lamaMagang: "2 bulan",
    pic: "Ibu Hartati",
    statusAktif: "aktif",
    tanggalMulai: "01/01/2025",
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    universitas: "Universitas Negeri Yogyakarta",
    jurusan: "Pendidikan Guru Kelas",
    bidang: "PGTK",
    lamaMagang: "3 bulan",
    pic: "Bapak Supriyanto",
    statusAktif: "aktif",
    tanggalMulai: "05/01/2025",
  },
  {
    id: "3",
    nama: "Ahmad Hidayat",
    universitas: "Institut Teknologi Purwokerto",
    jurusan: "Teknik Informatika",
    bidang: "Umum",
    lamaMagang: "2 bulan",
    pic: "Ibu Dewi",
    statusAktif: "aktif",
    tanggalMulai: "08/01/2025",
  },
  {
    id: "4",
    nama: "Rina Putri",
    universitas: "Universitas Muhammadiyah Purwokerto",
    jurusan: "Pendidikan IPA",
    bidang: "Kurikulum",
    lamaMagang: "3 bulan",
    pic: "Bapak Haryanto",
    statusAktif: "nonaktif",
    tanggalMulai: "10/12/2024",
  },
  {
    id: "5",
    nama: "Yudi Hermawan",
    universitas: "Universitas Jenderal Soedirman",
    jurusan: "Pendidikan Bahasa Inggris",
    bidang: "GTK",
    lamaMagang: "2 bulan",
    pic: "Ibu Tri Wahyuni",
    statusAktif: "aktif",
    tanggalMulai: "03/01/2025",
  },
];

const bidangOptions = ["Sapras", "Umum", "PGTK", "Kurikulum", "GTK", "Semua"];

export default function MahasiswaAktif() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBidang, setSelectedBidang] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MahasiswaAktifData | null>(
    null,
  );

  // Form state
  const [formData, setFormData] = useState({
    nama: "",
    universitas: "",
    jurusan: "",
    bidang: "Sapras",
    pic: "",
  });

  const [editFormData, setEditFormData] = useState({
    nama: "",
    universitas: "",
    jurusan: "",
    bidang: "Sapras",
    pic: "",
    statusAktif: "aktif" as const,
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    applyFilters(term, selectedBidang);
  };

  const handleBidangFilter = (bidang: string) => {
    setSelectedBidang(bidang);
    applyFilters(searchTerm, bidang);
  };

  const applyFilters = (term: string, bidang: string) => {
    let filtered = data.filter(
      (item) =>
        (item.nama.toLowerCase().includes(term) ||
          item.universitas.toLowerCase().includes(term) ||
          item.jurusan.toLowerCase().includes(term)) &&
        (bidang === "Semua" || item.bidang === bidang),
    );
    setFilteredData(filtered);
  };

  const openDetailModal = (item: MahasiswaAktifData) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const openEditModal = (item: MahasiswaAktifData) => {
    setSelectedItem(item);
    setEditFormData({
      nama: item.nama,
      universitas: item.universitas,
      jurusan: item.jurusan,
      bidang: item.bidang,
      pic: item.pic,
      statusAktif: item.statusAktif,
    });
    setEditModalOpen(true);
  };

  const handleEditStudent = () => {
    if (!editFormData.nama || !editFormData.universitas) {
      toast.error("Harap isi semua field yang diperlukan");
      return;
    }

    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              nama: editFormData.nama,
              universitas: editFormData.universitas,
              jurusan: editFormData.jurusan,
              bidang: editFormData.bidang,
              pic: editFormData.pic,
              statusAktif: editFormData.statusAktif,
            }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? {
                ...item,
                nama: editFormData.nama,
                universitas: editFormData.universitas,
                jurusan: editFormData.jurusan,
                bidang: editFormData.bidang,
                pic: editFormData.pic,
                statusAktif: editFormData.statusAktif,
              }
            : item,
        ),
      );
      toast.success(`✓ Data ${editFormData.nama} berhasil diperbarui`);
      setEditModalOpen(false);
    }
  };

  const handleToggleStatus = (id: string, nama: string) => {
    const updated = data.map((item) => {
      if (item.id === id) {
        const newStatus = item.statusAktif === "aktif" ? "nonaktif" : "aktif";
        return { ...item, statusAktif: newStatus };
      }
      return item;
    });
    setData(updated);
    setFilteredData(
      filteredData.map((item) => {
        if (item.id === id) {
          const newStatus = item.statusAktif === "aktif" ? "nonaktif" : "aktif";
          return { ...item, statusAktif: newStatus };
        }
        return item;
      }),
    );
    const newStatus =
      data.find((item) => item.id === id)?.statusAktif === "aktif"
        ? "Non-Aktif"
        : "Aktif";
    toast.success(`✓ Status ${nama} diubah menjadi ${newStatus}`);
  };

  const handleAddStudent = () => {
    if (!formData.nama || !formData.universitas) {
      toast.error("Harap isi semua field yang diperlukan");
      return;
    }

    const newItem: MahasiswaAktifData = {
      id: (Math.max(...data.map((d) => parseInt(d.id)), 0) + 1).toString(),
      nama: formData.nama,
      universitas: formData.universitas,
      jurusan: formData.jurusan,
      bidang: formData.bidang,
      lamaMagang: "3 bulan",
      pic: formData.pic,
      statusAktif: "aktif",
      tanggalMulai: new Date().toLocaleDateString("id-ID"),
    };

    setData([...data, newItem]);
    setFilteredData([...filteredData, newItem]);
    setFormData({
      nama: "",
      universitas: "",
      jurusan: "",
      bidang: "Sapras",
      pic: "",
    });
    toast.success(
      `✓ ${newItem.nama} berhasil ditambahkan ke data mahasiswa aktif`,
    );
    setAddModalOpen(false);
  };

  const handleRemoveStudent = (id: string, nama: string) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    setFilteredData(filteredData.filter((item) => item.id !== id));
    toast.success(`✓ ${nama} dihapus dari data mahasiswa aktif`);
  };

  const columns: Column<MahasiswaAktifData>[] = [
    {
      key: "nama",
      label: "Nama Mahasiswa",
      sortable: true,
    },
    {
      key: "universitas",
      label: "Universitas",
      sortable: true,
    },
    {
      key: "jurusan",
      label: "Jurusan",
    },
    {
      key: "bidang",
      label: "Bidang",
      sortable: true,
    },
    {
      key: "pic",
      label: "PIC Pembimbing",
    },
    {
      key: "lamaMagang",
      label: "Durasi Magang",
    },
    {
      key: "tanggalMulai",
      label: "Tanggal Mulai",
    },
    {
      key: "statusAktif",
      label: "Status",
      render: (value) => (
        <Badge
          className={
            value === "aktif"
              ? "bg-green-200 text-green-700"
              : "bg-gray-200 text-gray-700"
          }
        >
          {value === "aktif" ? "Aktif" : "Non-Aktif"}
        </Badge>
      ),
    },
    {
      key: "id",
      label: "Aksi",
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => openDetailModal(row)}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Lihat Detail"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => openEditModal(row)}
            className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleToggleStatus(row.id, row.nama)}
            className="px-3 py-1.5 text-sm font-medium rounded-lg transition-colors"
            style={{
              backgroundColor:
                row.statusAktif === "aktif" ? "#dcfce7" : "#e5e7eb",
              color: row.statusAktif === "aktif" ? "#16a34a" : "#4b5563",
            }}
            title={row.statusAktif === "aktif" ? "Nonaktifkan" : "Aktifkan"}
          >
            {row.statusAktif === "aktif" ? "Aktif" : "Non-Aktif"}
          </button>
          <button
            onClick={() => handleRemoveStudent(row.id, row.nama)}
            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Hapus"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Data Mahasiswa Aktif
            </h1>
            <p className="text-gray-600 mt-2">
              Daftar mahasiswa yang sudah diterima dan sedang menjalankan magang
            </p>
          </div>
          <Button
            onClick={() => setAddModalOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" />
            Tambah Mahasiswa
          </Button>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cari Mahasiswa
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan nama, universitas, atau jurusan..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter Bidang
              </label>
              <div className="flex flex-wrap gap-2">
                {bidangOptions.map((bidang) => (
                  <button
                    key={bidang}
                    onClick={() => handleBidangFilter(bidang)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedBidang === bidang
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {bidang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-4 text-sm text-gray-600">
            Menampilkan {filteredData.length} dari {data.length} mahasiswa aktif
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={`Detail Mahasiswa: ${selectedItem?.nama}`}
        submitLabel="Tutup"
        onSubmit={() => setDetailModalOpen(false)}
      >
        {selectedItem && (
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-600">Nama Mahasiswa</p>
              <p className="font-medium text-gray-900">{selectedItem.nama}</p>
            </div>
            <div>
              <p className="text-gray-600">Universitas</p>
              <p className="font-medium text-gray-900">
                {selectedItem.universitas}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Jurusan</p>
              <p className="font-medium text-gray-900">
                {selectedItem.jurusan}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Bidang Magang</p>
              <p className="font-medium text-gray-900">{selectedItem.bidang}</p>
            </div>
            <div>
              <p className="text-gray-600">Durasi Magang</p>
              <p className="font-medium text-gray-900">
                {selectedItem.lamaMagang}
              </p>
            </div>
            <div>
              <p className="text-gray-600">PIC Pembimbing</p>
              <p className="font-medium text-gray-900">{selectedItem.pic}</p>
            </div>
            <div>
              <p className="text-gray-600">Tanggal Mulai</p>
              <p className="font-medium text-gray-900">
                {selectedItem.tanggalMulai}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Status</p>
              <Badge
                className={
                  selectedItem.statusAktif === "aktif"
                    ? "bg-green-200 text-green-700"
                    : "bg-gray-200 text-gray-700"
                }
              >
                {selectedItem.statusAktif === "aktif" ? "Aktif" : "Non-Aktif"}
              </Badge>
            </div>
          </div>
        )}
      </FormModal>

      {/* Add Modal */}
      <FormModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        title="Tambah Mahasiswa Aktif"
        submitLabel="Tambah"
        onSubmit={handleAddStudent}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nama Mahasiswa *
            </label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
              placeholder="Masukkan nama mahasiswa"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Universitas *
            </label>
            <input
              type="text"
              value={formData.universitas}
              onChange={(e) =>
                setFormData({ ...formData, universitas: e.target.value })
              }
              placeholder="Masukkan universitas"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Jurusan
            </label>
            <input
              type="text"
              value={formData.jurusan}
              onChange={(e) =>
                setFormData({ ...formData, jurusan: e.target.value })
              }
              placeholder="Masukkan jurusan"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Bidang Magang
            </label>
            <select
              value={formData.bidang}
              onChange={(e) =>
                setFormData({ ...formData, bidang: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            >
              {bidangOptions
                .filter((b) => b !== "Semua")
                .map((bidang) => (
                  <option key={bidang} value={bidang}>
                    {bidang}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              PIC Pembimbing
            </label>
            <input
              type="text"
              value={formData.pic}
              onChange={(e) =>
                setFormData({ ...formData, pic: e.target.value })
              }
              placeholder="Masukkan nama PIC"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>
      </FormModal>

      {/* Edit Modal */}
      <FormModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        title="Edit Mahasiswa Aktif"
        submitLabel="Simpan Perubahan"
        onSubmit={handleEditStudent}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nama Mahasiswa *
            </label>
            <input
              type="text"
              value={editFormData.nama}
              onChange={(e) =>
                setEditFormData({ ...editFormData, nama: e.target.value })
              }
              placeholder="Masukkan nama mahasiswa"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Universitas *
            </label>
            <input
              type="text"
              value={editFormData.universitas}
              onChange={(e) =>
                setEditFormData({
                  ...editFormData,
                  universitas: e.target.value,
                })
              }
              placeholder="Masukkan universitas"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Jurusan
            </label>
            <input
              type="text"
              value={editFormData.jurusan}
              onChange={(e) =>
                setEditFormData({ ...editFormData, jurusan: e.target.value })
              }
              placeholder="Masukkan jurusan"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Bidang Magang
            </label>
            <select
              value={editFormData.bidang}
              onChange={(e) =>
                setEditFormData({ ...editFormData, bidang: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            >
              {bidangOptions
                .filter((b) => b !== "Semua")
                .map((bidang) => (
                  <option key={bidang} value={bidang}>
                    {bidang}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              PIC Pembimbing
            </label>
            <input
              type="text"
              value={editFormData.pic}
              onChange={(e) =>
                setEditFormData({ ...editFormData, pic: e.target.value })
              }
              placeholder="Masukkan nama PIC"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div className="border-t border-gray-200 pt-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Status
            </label>
            <div className="flex gap-3">
              <button
                onClick={() =>
                  setEditFormData({ ...editFormData, statusAktif: "aktif" })
                }
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                  editFormData.statusAktif === "aktif"
                    ? "bg-green-200 text-green-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Aktif
              </button>
              <button
                onClick={() =>
                  setEditFormData({ ...editFormData, statusAktif: "nonaktif" })
                }
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                  editFormData.statusAktif === "nonaktif"
                    ? "bg-gray-300 text-gray-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Non-Aktif
              </button>
            </div>
          </div>
        </div>
      </FormModal>
    </Layout>
  );
}
