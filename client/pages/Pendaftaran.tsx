import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Search, Plus, Eye, Check, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface PendaftarData {
  id: string;
  nama: string;
  nim: string;
  email: string;
  noTelepon: string;
  alamat: string;
  universitas: string;
  jurusan: string;
  semester: number;
  lamaMagang: string;
  bidangTujuan: string;
  tanggalDaftar: string;
  status: "menunggu" | "diterima" | "ditolak";
  cv?: string;
  dokumenPendukung?: string;
}

const initialData: PendaftarData[] = [
  {
    id: "1",
    nama: "Budi Santoso",
    nim: "19001234",
    email: "budi@email.com",
    noTelepon: "081234567890",
    alamat: "Jl. Merdeka No. 123",
    universitas: "Universitas Jenderal Soedirman",
    jurusan: "Pendidikan Teknik",
    semester: 7,
    lamaMagang: "2 bulan",
    bidangTujuan: "Sapras",
    tanggalDaftar: "15/01/2025 10:30",
    status: "menunggu",
    cv: "CV_Budi_Santoso.pdf",
    dokumenPendukung: "Transkrip_Budi_Santoso.pdf",
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    nim: "19001235",
    email: "siti@email.com",
    noTelepon: "082345678901",
    alamat: "Jl. Sudirman No. 456",
    universitas: "Universitas Negeri Yogyakarta",
    jurusan: "Pendidikan Guru Kelas",
    semester: 7,
    lamaMagang: "3 bulan",
    bidangTujuan: "PGTK",
    tanggalDaftar: "14/01/2025 14:15",
    status: "diterima",
    cv: "CV_Siti_Nurhaliza.pdf",
    dokumenPendukung: "Transkrip_Siti_Nurhaliza.pdf",
  },
  {
    id: "3",
    nama: "Ravi Wijaya",
    nim: "19001236",
    email: "ravi@email.com",
    noTelepon: "083456789012",
    alamat: "Jl. Ahmad Yani No. 789",
    universitas: "Institut Teknologi Purwokerto",
    jurusan: "Teknik Informatika",
    semester: 6,
    lamaMagang: "2 bulan",
    bidangTujuan: "Umum",
    tanggalDaftar: "13/01/2025 09:45",
    status: "menunggu",
    cv: "CV_Ravi_Wijaya.pdf",
    dokumenPendukung: "Transkrip_Ravi_Wijaya.pdf",
  },
  {
    id: "4",
    nama: "Dewi Lestari",
    nim: "19001237",
    email: "dewi@email.com",
    noTelepon: "084567890123",
    alamat: "Jl. Diponegoro No. 321",
    universitas: "Universitas Muhammadiyah Purwokerto",
    jurusan: "Pendidikan IPA",
    semester: 7,
    lamaMagang: "1 bulan",
    bidangTujuan: "Kurikulum",
    tanggalDaftar: "12/01/2025 11:20",
    status: "ditolak",
    cv: "CV_Dewi_Lestari.pdf",
    dokumenPendukung: "Transkrip_Dewi_Lestari.pdf",
  },
];

const statusColors = {
  menunggu: {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    badge: "bg-yellow-200",
  },
  diterima: {
    bg: "bg-green-50",
    text: "text-green-700",
    badge: "bg-green-200",
  },
  ditolak: { bg: "bg-red-50", text: "text-red-700", badge: "bg-red-200" },
};

export default function Pendaftaran() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Selected item
  const [selectedItem, setSelectedItem] = useState<PendaftarData | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    nama: "",
    nim: "",
    email: "",
    noTelepon: "",
    universitas: "",
    cv: "",
    dokumenPendukung: "",
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = data.filter(
      (item) =>
        item.nama.toLowerCase().includes(term) ||
        item.email.toLowerCase().includes(term) ||
        item.universitas.toLowerCase().includes(term),
    );
    setFilteredData(filtered);
  };

  const openDetailModal = (item: PendaftarData) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const openVerifyModal = (item: PendaftarData) => {
    setSelectedItem(item);
    setVerifyModalOpen(true);
  };

  const openRejectModal = (item: PendaftarData) => {
    setSelectedItem(item);
    setRejectReason("");
    setRejectModalOpen(true);
  };

  const handleVerify = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? { ...item, status: "diterima" as const }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? { ...item, status: "diterima" as const }
            : item,
        ),
      );
      toast.success(
        `✓ ${selectedItem.nama} berhasil diverifikasi dan diterima`,
      );
      setVerifyModalOpen(false);
    }
  };

  const handleReject = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? { ...item, status: "ditolak" as const }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? { ...item, status: "ditolak" as const }
            : item,
        ),
      );
      const message = rejectReason
        ? `✗ ${selectedItem.nama} ditolak. Alasan: ${rejectReason}`
        : `✗ ${selectedItem.nama} ditolak`;
      toast.error(message);
      setRejectModalOpen(false);
    }
  };

  const handleAddRegistration = () => {
    if (
      !formData.nama ||
      !formData.email ||
      !formData.universitas ||
      !formData.nim
    ) {
      toast.error("Harap isi semua field yang diperlukan");
      return;
    }

    const newItem: PendaftarData = {
      id: (Math.max(...data.map((d) => parseInt(d.id)), 0) + 1).toString(),
      nama: formData.nama,
      nim: formData.nim,
      email: formData.email,
      noTelepon: formData.noTelepon,
      alamat: "",
      universitas: formData.universitas,
      jurusan: "",
      semester: 0,
      lamaMagang: "",
      bidangTujuan: "",
      tanggalDaftar: new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "menunggu",
      cv: formData.cv,
      dokumenPendukung: formData.dokumenPendukung,
    };

    setData([...data, newItem]);
    setFilteredData([...filteredData, newItem]);
    setFormData({
      nama: "",
      nim: "",
      email: "",
      noTelepon: "",
      universitas: "",
      cv: "",
      dokumenPendukung: "",
    });
    toast.success(`✓ ${newItem.nama} berhasil ditambahkan ke daftar pendaftar`);
    setAddModalOpen(false);
  };

  const columns: Column<PendaftarData>[] = [
    {
      key: "nama",
      label: "Nama Lengkap",
      sortable: true,
    },
    {
      key: "nim",
      label: "NIM/NIS",
      sortable: true,
    },
    {
      key: "email",
      label: "Email",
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
      key: "bidangTujuan",
      label: "Bidang Tujuan",
    },
    {
      key: "lamaMagang",
      label: "Durasi",
    },
    {
      key: "tanggalDaftar",
      label: "Tanggal Daftar",
      sortable: true,
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <Badge
          className={statusColors[value as keyof typeof statusColors].badge}
        >
          {value === "menunggu"
            ? "Menunggu"
            : value === "diterima"
              ? "Diterima"
              : "Ditolak"}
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
          {row.status === "menunggu" && (
            <>
              <button
                onClick={() => openVerifyModal(row)}
                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Verifikasi"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => openRejectModal(row)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Tolak"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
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
              Data Pendaftaran
            </h1>
            <p className="text-gray-600 mt-2">
              Kelola data pendaftar magang ke Dinas Pendidikan Banyumas
            </p>
          </div>
          <Button
            onClick={() => setAddModalOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" />
            Tambah Pendaftar
          </Button>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari berdasarkan nama, email, atau universitas..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
          </div>

          <div className="mb-4 text-sm text-gray-600">
            Menampilkan {filteredData.length} dari {data.length} pendaftar
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={`Detail Pendaftar: ${selectedItem?.nama}`}
        submitLabel="Tutup"
        onSubmit={() => setDetailModalOpen(false)}
      >
        {selectedItem && (
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-600">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{selectedItem.nama}</p>
            </div>
            <div>
              <p className="text-gray-600">NIM/NIS</p>
              <p className="font-medium text-gray-900">{selectedItem.nim}</p>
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
              <p className="text-gray-600">Alamat</p>
              <p className="font-medium text-gray-900">{selectedItem.alamat}</p>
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
              <p className="text-gray-600">Semester</p>
              <p className="font-medium text-gray-900">
                {selectedItem.semester}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Bidang Tujuan</p>
              <p className="font-medium text-gray-900">
                {selectedItem.bidangTujuan}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Durasi Magang</p>
              <p className="font-medium text-gray-900">
                {selectedItem.lamaMagang}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-gray-600">CV</p>
              {selectedItem.cv ? (
                <a
                  href="#"
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  {selectedItem.cv}
                </a>
              ) : (
                <p className="text-gray-500">-</p>
              )}
            </div>
            <div>
              <p className="text-gray-600">Dokumen Pendukung</p>
              {selectedItem.dokumenPendukung ? (
                <a
                  href="#"
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  {selectedItem.dokumenPendukung}
                </a>
              ) : (
                <p className="text-gray-500">-</p>
              )}
            </div>
          </div>
        )}
      </FormModal>

      {/* Verify Modal */}
      <FormModal
        open={verifyModalOpen}
        onOpenChange={setVerifyModalOpen}
        title="Verifikasi Pendaftar"
        submitLabel="Verifikasi & Terima"
        onSubmit={handleVerify}
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Apakah Anda yakin ingin memverifikasi dan menerima pendaftar
            berikut?
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-gray-700">
              {selectedItem?.nama}
            </p>
            <p className="text-sm text-gray-600">{selectedItem?.universitas}</p>
          </div>
        </div>
      </FormModal>

      {/* Reject Modal */}
      <FormModal
        open={rejectModalOpen}
        onOpenChange={setRejectModalOpen}
        title="Tolak Pendaftar"
        submitLabel="Konfirmasi Penolakan"
        submitVariant="destructive"
        onSubmit={handleReject}
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Nama Pendaftar
            </p>
            <p className="text-gray-900 font-medium">{selectedItem?.nama}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Alasan Penolakan (Opsional)
            </label>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Masukkan alasan penolakan..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={3}
            />
          </div>
        </div>
      </FormModal>

      {/* Add Modal */}
      <FormModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        title="Tambah Pendaftar Baru"
        submitLabel="Tambah"
        onSubmit={handleAddRegistration}
      >
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Nama Lengkap *
            </label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
              placeholder="Masukkan nama lengkap"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              NIM/NIS *
            </label>
            <input
              type="text"
              value={formData.nim}
              onChange={(e) =>
                setFormData({ ...formData, nim: e.target.value })
              }
              placeholder="Masukkan NIM atau NIS"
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
              CV
            </label>
            <input
              type="text"
              value={formData.cv}
              onChange={(e) => setFormData({ ...formData, cv: e.target.value })}
              placeholder="Nama file CV (contoh: CV_John.pdf)"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Dokumen Pendukung
            </label>
            <input
              type="text"
              value={formData.dokumenPendukung}
              onChange={(e) =>
                setFormData({ ...formData, dokumenPendukung: e.target.value })
              }
              placeholder="Nama file dokumen pendukung (contoh: Transkrip.pdf)"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>
      </FormModal>
    </Layout>
  );
}
