import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface PICData {
  id: string;
  nama: string;
  bidang: string;
  jabatan: string;
  email: string;
  noTelepon: string;
  jumlahMahasiswa: number;
}

const initialData: PICData[] = [
  {
    id: "1",
    nama: "Ibu Hartati",
    bidang: "Sapras",
    jabatan: "Kepala Sapras",
    email: "hartati@pendidikan.go.id",
    noTelepon: "082112345678",
    jumlahMahasiswa: 8,
  },
  {
    id: "2",
    nama: "Bapak Supriyanto",
    bidang: "PGTK",
    jabatan: "Koordinator PGTK",
    email: "supriyanto@pendidikan.go.id",
    noTelepon: "082112345679",
    jumlahMahasiswa: 12,
  },
  {
    id: "3",
    nama: "Ibu Dewi",
    bidang: "Umum",
    jabatan: "Staf Umum",
    email: "dewi@pendidikan.go.id",
    noTelepon: "082112345680",
    jumlahMahasiswa: 5,
  },
  {
    id: "4",
    nama: "Bapak Haryanto",
    bidang: "Kurikulum",
    jabatan: "Kepala Kurikulum",
    email: "haryanto@pendidikan.go.id",
    noTelepon: "082112345681",
    jumlahMahasiswa: 10,
  },
  {
    id: "5",
    nama: "Ibu Tri Wahyuni",
    bidang: "GTK",
    jabatan: "Koordinator GTK",
    email: "triwahyuni@pendidikan.go.id",
    noTelepon: "082112345682",
    jumlahMahasiswa: 7,
  },
];

const bidangOptions = ["Sapras", "PGTK", "Umum", "Kurikulum", "GTK", "Semua"];

interface SupervisedStudent {
  id: string;
  nama: string;
  universitas: string;
  jurusan: string;
  bidang: string;
  statusAktif: "aktif" | "nonaktif";
}

const supervisedStudentsMap: Record<string, SupervisedStudent[]> = {
  "Ibu Hartati": [
    {
      id: "1",
      nama: "Budi Santoso",
      universitas: "Universitas Jenderal Soedirman",
      jurusan: "Pendidikan Teknik",
      bidang: "Sapras",
      statusAktif: "aktif",
    },
    {
      id: "6",
      nama: "Sinta Wijaya",
      universitas: "Universitas Diponegoro",
      jurusan: "Teknik Sipil",
      bidang: "Sapras",
      statusAktif: "aktif",
    },
    {
      id: "7",
      nama: "Ari Setiawan",
      universitas: "Universitas Gadjah Mada",
      jurusan: "Teknik Mesin",
      bidang: "Sapras",
      statusAktif: "aktif",
    },
  ],
  "Bapak Supriyanto": [
    {
      id: "2",
      nama: "Siti Nurhaliza",
      universitas: "Universitas Negeri Yogyakarta",
      jurusan: "Pendidikan Guru Kelas",
      bidang: "PGTK",
      statusAktif: "aktif",
    },
    {
      id: "8",
      nama: "Nur Cahya",
      universitas: "Universitas Pendidikan Indonesia",
      jurusan: "Pendidikan Matematika",
      bidang: "PGTK",
      statusAktif: "aktif",
    },
  ],
  "Ibu Dewi": [
    {
      id: "3",
      nama: "Ahmad Hidayat",
      universitas: "Institut Teknologi Purwokerto",
      jurusan: "Teknik Informatika",
      bidang: "Umum",
      statusAktif: "aktif",
    },
  ],
  "Bapak Haryanto": [
    {
      id: "4",
      nama: "Rina Putri",
      universitas: "Universitas Muhammadiyah Purwokerto",
      jurusan: "Pendidikan IPA",
      bidang: "Kurikulum",
      statusAktif: "nonaktif",
    },
    {
      id: "9",
      nama: "Lisa Oktaviana",
      universitas: "Universitas Negeri Semarang",
      jurusan: "Pendidikan Biologi",
      bidang: "Kurikulum",
      statusAktif: "aktif",
    },
  ],
  "Ibu Tri Wahyuni": [
    {
      id: "5",
      nama: "Yudi Hermawan",
      universitas: "Universitas Jenderal Soedirman",
      jurusan: "Pendidikan Bahasa Inggris",
      bidang: "GTK",
      statusAktif: "aktif",
    },
    {
      id: "10",
      nama: "Maya Putri",
      universitas: "Universitas Negeri Malang",
      jurusan: "Pendidikan Bahasa Indonesia",
      bidang: "GTK",
      statusAktif: "aktif",
    },
  ],
};

export default function PIC() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBidang, setSelectedBidang] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [studentListModalOpen, setStudentListModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PICData | null>(null);
  const [selectedStudents, setSelectedStudents] = useState<SupervisedStudent[]>(
    [],
  );

  // Form state
  const [formData, setFormData] = useState({
    nama: "",
    bidang: "Sapras",
    jabatan: "",
    email: "",
    noTelepon: "",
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
          item.email.toLowerCase().includes(term) ||
          item.jabatan.toLowerCase().includes(term)) &&
        (bidang === "Semua" || item.bidang === bidang),
    );
    setFilteredData(filtered);
  };

  const openDetailModal = (item: PICData) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const openAddModal = () => {
    setFormData({
      nama: "",
      bidang: "Sapras",
      jabatan: "",
      email: "",
      noTelepon: "",
    });
    setSelectedItem(null);
    setAddModalOpen(true);
  };

  const openEditModal = (item: PICData) => {
    setSelectedItem(item);
    setFormData({
      nama: item.nama,
      bidang: item.bidang,
      jabatan: item.jabatan,
      email: item.email,
      noTelepon: item.noTelepon,
    });
    setEditModalOpen(true);
  };

  const openStudentListModal = (item: PICData) => {
    setSelectedItem(item);
    setSelectedStudents(supervisedStudentsMap[item.nama] || []);
    setStudentListModalOpen(true);
  };

  const handleAddPIC = () => {
    if (!formData.nama || !formData.email || !formData.jabatan) {
      toast.error("Harap isi semua field yang diperlukan");
      return;
    }

    const newItem: PICData = {
      id: (Math.max(...data.map((d) => parseInt(d.id)), 0) + 1).toString(),
      nama: formData.nama,
      bidang: formData.bidang,
      jabatan: formData.jabatan,
      email: formData.email,
      noTelepon: formData.noTelepon,
      jumlahMahasiswa: 0,
    };

    setData([...data, newItem]);
    setFilteredData([...filteredData, newItem]);
    toast.success(`✓ ${newItem.nama} berhasil ditambahkan sebagai PIC`);
    setAddModalOpen(false);
  };

  const handleEditPIC = () => {
    if (!formData.nama || !formData.email || !formData.jabatan) {
      toast.error("Harap isi semua field yang diperlukan");
      return;
    }

    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              nama: formData.nama,
              bidang: formData.bidang,
              jabatan: formData.jabatan,
              email: formData.email,
              noTelepon: formData.noTelepon,
            }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? {
                ...item,
                nama: formData.nama,
                bidang: formData.bidang,
                jabatan: formData.jabatan,
                email: formData.email,
                noTelepon: formData.noTelepon,
              }
            : item,
        ),
      );
      toast.success(`✓ Data ${formData.nama} berhasil diperbarui`);
      setEditModalOpen(false);
    }
  };

  const handleDeletePIC = (id: string, nama: string) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    setFilteredData(filteredData.filter((item) => item.id !== id));
    toast.success(`✓ ${nama} berhasil dihapus dari data PIC`);
  };

  const columns: Column<PICData>[] = [
    {
      key: "nama",
      label: "Nama PIC",
      sortable: true,
    },
    {
      key: "bidang",
      label: "Bidang",
      sortable: true,
    },
    {
      key: "jabatan",
      label: "Jabatan / Posisi",
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "noTelepon",
      label: "Nomor Telepon",
    },
    {
      key: "jumlahMahasiswa",
      label: "Mahasiswa Dibimbing",
      render: (value, row) => (
        <button
          onClick={() => openStudentListModal(row)}
          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors cursor-pointer"
        >
          {value} orang
        </button>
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
            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDeletePIC(row.id, row.nama)}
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
              Data PIC (Pembimbing Lapangan)
            </h1>
            <p className="text-gray-600 mt-2">
              Kelola data pembimbing di setiap bidang magang
            </p>
          </div>
          <Button
            onClick={openAddModal}
            className="bg-red-600 hover:bg-red-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" />
            Tambah PIC
          </Button>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cari PIC
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan nama, email, atau jabatan..."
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
            Menampilkan {filteredData.length} dari {data.length} PIC
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={`Detail PIC: ${selectedItem?.nama}`}
        submitLabel="Tutup"
        onSubmit={() => setDetailModalOpen(false)}
      >
        {selectedItem && (
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-600">Nama PIC</p>
              <p className="font-medium text-gray-900">{selectedItem.nama}</p>
            </div>
            <div>
              <p className="text-gray-600">Bidang</p>
              <p className="font-medium text-gray-900">{selectedItem.bidang}</p>
            </div>
            <div>
              <p className="text-gray-600">Jabatan</p>
              <p className="font-medium text-gray-900">
                {selectedItem.jabatan}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{selectedItem.email}</p>
            </div>
            <div>
              <p className="text-gray-600">Nomor Telepon</p>
              <p className="font-medium text-gray-900">
                {selectedItem.noTelepon}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Jumlah Mahasiswa Dibimbing</p>
              <p className="font-medium text-gray-900">
                {selectedItem.jumlahMahasiswa} orang
              </p>
            </div>
          </div>
        )}
      </FormModal>

      {/* Add Modal */}
      <FormModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        title="Tambah PIC Baru"
        submitLabel="Tambah"
        onSubmit={handleAddPIC}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nama *
            </label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
              placeholder="Masukkan nama PIC"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Bidang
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
              Jabatan *
            </label>
            <input
              type="text"
              value={formData.jabatan}
              onChange={(e) =>
                setFormData({ ...formData, jabatan: e.target.value })
              }
              placeholder="Masukkan jabatan"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Masukkan email"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nomor Telepon
            </label>
            <input
              type="tel"
              value={formData.noTelepon}
              onChange={(e) =>
                setFormData({ ...formData, noTelepon: e.target.value })
              }
              placeholder="Masukkan nomor telepon"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>
      </FormModal>

      {/* Edit Modal */}
      <FormModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        title={`Edit PIC: ${selectedItem?.nama}`}
        submitLabel="Simpan Perubahan"
        onSubmit={handleEditPIC}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nama *
            </label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
              placeholder="Masukkan nama PIC"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Bidang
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
              Jabatan *
            </label>
            <input
              type="text"
              value={formData.jabatan}
              onChange={(e) =>
                setFormData({ ...formData, jabatan: e.target.value })
              }
              placeholder="Masukkan jabatan"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Masukkan email"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nomor Telepon
            </label>
            <input
              type="tel"
              value={formData.noTelepon}
              onChange={(e) =>
                setFormData({ ...formData, noTelepon: e.target.value })
              }
              placeholder="Masukkan nomor telepon"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>
      </FormModal>

      {/* Student List Modal */}
      <FormModal
        open={studentListModalOpen}
        onOpenChange={setStudentListModalOpen}
        title={`Mahasiswa Dibimbing: ${selectedItem?.nama}`}
        submitLabel="Tutup"
        onSubmit={() => setStudentListModalOpen(false)}
      >
        {selectedStudents.length > 0 ? (
          <div className="space-y-3">
            {selectedStudents.map((student) => (
              <div
                key={student.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{student.nama}</p>
                    <p className="text-sm text-gray-600">
                      {student.universitas}
                    </p>
                    <p className="text-sm text-gray-600">{student.jurusan}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {student.bidang}
                      </span>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded ${
                          student.statusAktif === "aktif"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {student.statusAktif === "aktif"
                          ? "Aktif"
                          : "Non-Aktif"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600">
              Tidak ada mahasiswa yang dibimbing oleh PIC ini
            </p>
          </div>
        )}
      </FormModal>
    </Layout>
  );
}
