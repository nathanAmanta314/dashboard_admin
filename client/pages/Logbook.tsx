import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import {
  Search,
  Plus,
  Eye,
  CheckCircle2,
  AlertCircle,
  FileText,
  Image,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface LogbookData {
  id: string;
  nama: string;
  bidang: string;
  tanggal: string;
  waktu: string;
  judulKegiatan: string;
  statusValidasi: "menunggu" | "valid" | "revisi";
  deskripsiKegiatan?: string;
  dokumenPendukung?: string[];
}

const initialData: LogbookData[] = [
  {
    id: "1",
    nama: "Budi Santoso",
    bidang: "Sapras",
    tanggal: "16/01/2025",
    waktu: "08:00",
    judulKegiatan: "Inventaris barang di gudang sapras",
    statusValidasi: "valid",
    deskripsiKegiatan:
      "Melakukan pencatatan dan pemeriksaan barang-barang yang tersimpan di gudang sapras untuk memastikan ketersediaan dan kondisi barang.",
    dokumenPendukung: [
      "Foto_Inventaris_1.jpg",
      "Foto_Inventaris_2.jpg",
      "Laporan_Inventaris.pdf",
    ],
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    bidang: "PGTK",
    tanggal: "16/01/2025",
    waktu: "09:15",
    judulKegiatan: "Membantu persiapan pembelajaran di kelas 1A",
    statusValidasi: "menunggu",
    deskripsiKegiatan:
      "Membantu guru dalam menyiapkan media pembelajaran, membuat LKS, dan mengatur ruang kelas untuk pembelajaran yang lebih menarik.",
    dokumenPendukung: ["Foto_Kelas_1A.jpg", "LKS_Matematika.pdf"],
  },
  {
    id: "3",
    nama: "Ahmad Hidayat",
    bidang: "Umum",
    tanggal: "16/01/2025",
    waktu: "10:30",
    judulKegiatan: "Verifikasi dokumen administrasi",
    statusValidasi: "valid",
    deskripsiKegiatan:
      "Melakukan pengarsipan dan verifikasi dokumen administrasi sekolah untuk memastikan semua dokumen tercatat dengan baik.",
    dokumenPendukung: ["Checklist_Verifikasi.pdf"],
  },
  {
    id: "4",
    nama: "Yudi Hermawan",
    bidang: "GTK",
    tanggal: "15/01/2025",
    waktu: "14:00",
    judulKegiatan: "Koordinasi dengan guru kelas V",
    statusValidasi: "revisi",
    deskripsiKegiatan:
      "Melakukan koordinasi dengan guru kelas V untuk mempersiapkan rancangan program pengembangan kurikulum.",
    dokumenPendukung: ["Notulen_Rapat.pdf"],
  },
];

const statusColors = {
  menunggu: { bg: "bg-yellow-100 text-yellow-700", badge: "bg-yellow-200" },
  valid: { bg: "bg-green-100 text-green-700", badge: "bg-green-200" },
  revisi: { bg: "bg-red-100 text-red-700", badge: "bg-red-200" },
};

export default function Logbook() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [validateModalOpen, setValidateModalOpen] = useState(false);
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LogbookData | null>(null);
  const [revisionReason, setRevisionReason] = useState("");

  // Document state
  const [newDocument, setNewDocument] = useState("");

  const statusOptions = ["Menunggu", "Valid", "Revisi", "Semua"];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    applyFilters(term, selectedStatus);
  };

  const handleStatusFilter = (status: string) => {
    setSelectedStatus(status);
    applyFilters(searchTerm, status);
  };

  const applyFilters = (term: string, status: string) => {
    let filtered = data.filter(
      (item) =>
        (item.nama.toLowerCase().includes(term) ||
          item.bidang.toLowerCase().includes(term) ||
          item.judulKegiatan.toLowerCase().includes(term)) &&
        (status === "Semua" || item.statusValidasi === status.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  const openDetailModal = (item: LogbookData) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const openValidateModal = (item: LogbookData) => {
    setSelectedItem(item);
    setValidateModalOpen(true);
  };

  const openRevisionModal = (item: LogbookData) => {
    setSelectedItem(item);
    setRevisionReason("");
    setRevisionModalOpen(true);
  };

  const handleValidate = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? { ...item, statusValidasi: "valid" as const }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? { ...item, statusValidasi: "valid" as const }
            : item,
        ),
      );
      toast.success(`✓ Logbook ${selectedItem.nama} berhasil divalidasi`);
      setValidateModalOpen(false);
    }
  };

  const handleRevision = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? { ...item, statusValidasi: "revisi" as const }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? { ...item, statusValidasi: "revisi" as const }
            : item,
        ),
      );
      const message = revisionReason
        ? `✗ Logbook ${selectedItem.nama} diminta revisi. Alasan: ${revisionReason}`
        : `✗ Logbook ${selectedItem.nama} diminta revisi`;
      toast.error(message);
      setRevisionModalOpen(false);
    }
  };

  const columns: Column<LogbookData>[] = [
    {
      key: "nama",
      label: "Nama Mahasiswa",
      sortable: true,
    },
    {
      key: "bidang",
      label: "Bidang",
    },
    {
      key: "tanggal",
      label: "Tanggal",
      sortable: true,
    },
    {
      key: "waktu",
      label: "Waktu",
    },
    {
      key: "judulKegiatan",
      label: "Judul Logbook",
      render: (value) => (
        <span className="truncate" title={value}>
          {value}
        </span>
      ),
    },
    {
      key: "statusValidasi",
      label: "Status Validasi",
      render: (value) => (
        <Badge
          className={statusColors[value as keyof typeof statusColors].badge}
        >
          {value === "menunggu"
            ? "Menunggu"
            : value === "valid"
              ? "Valid"
              : "Revisi"}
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
          {row.statusValidasi === "menunggu" && (
            <>
              <button
                onClick={() => openValidateModal(row)}
                className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Validasi"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => openRevisionModal(row)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Minta Revisi"
              >
                <AlertCircle className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  const totalMenunggu = data.filter(
    (x) => x.statusValidasi === "menunggu",
  ).length;
  const totalValid = data.filter((x) => x.statusValidasi === "valid").length;
  const totalRevisi = data.filter((x) => x.statusValidasi === "revisi").length;

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Logbook Mahasiswa
            </h1>
            <p className="text-gray-600 mt-2">
              Lihat dan validasi logbook harian mahasiswa
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Menunggu Validasi
                </p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {totalMenunggu}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Sudah Divalidasi
                </p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {totalValid}
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Diminta Revisi
                </p>
                <p className="text-3xl font-bold text-red-600 mt-2">
                  {totalRevisi}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </Card>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cari Logbook
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan nama, bidang, atau judul kegiatan..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter Status
              </label>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedStatus === status
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-4 text-sm text-gray-600">
            Menampilkan {filteredData.length} logbook
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={`Detail Logbook: ${selectedItem?.nama}`}
        submitLabel="Tutup"
        onSubmit={() => setDetailModalOpen(false)}
      >
        {selectedItem && (
          <div className="space-y-3 text-sm max-h-96 overflow-y-auto">
            <div>
              <p className="text-gray-600">Nama Mahasiswa</p>
              <p className="font-medium text-gray-900">{selectedItem.nama}</p>
            </div>
            <div>
              <p className="text-gray-600">Bidang</p>
              <p className="font-medium text-gray-900">{selectedItem.bidang}</p>
            </div>
            <div>
              <p className="text-gray-600">Tanggal & Waktu</p>
              <p className="font-medium text-gray-900">
                {selectedItem.tanggal} {selectedItem.waktu}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Judul Kegiatan</p>
              <p className="font-medium text-gray-900">
                {selectedItem.judulKegiatan}
              </p>
            </div>
            {selectedItem.deskripsiKegiatan && (
              <div>
                <p className="text-gray-600">Deskripsi Kegiatan</p>
                <p className="font-medium text-gray-900">
                  {selectedItem.deskripsiKegiatan}
                </p>
              </div>
            )}
            <div>
              <p className="text-gray-600">Status Validasi</p>
              <Badge
                className={
                  statusColors[
                    selectedItem.statusValidasi as keyof typeof statusColors
                  ].badge
                }
              >
                {selectedItem.statusValidasi === "menunggu"
                  ? "Menunggu"
                  : selectedItem.statusValidasi === "valid"
                    ? "Valid"
                    : "Revisi"}
              </Badge>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-gray-600 mb-2 font-medium">
                Dokumen Pendukung
              </p>
              {selectedItem.dokumenPendukung &&
              selectedItem.dokumenPendukung.length > 0 ? (
                <div className="space-y-2">
                  {selectedItem.dokumenPendukung.map((doc, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="flex items-center gap-2 p-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors text-blue-600 hover:text-blue-700"
                    >
                      {doc.endsWith(".pdf") ? (
                        <FileText className="w-4 h-4" />
                      ) : (
                        <Image className="w-4 h-4" />
                      )}
                      <span className="text-sm truncate">{doc}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  Tidak ada dokumen pendukung
                </p>
              )}
              <div className="mt-3 pt-3 border-t border-gray-200">
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Tambah Dokumen
                </label>
                <input
                  type="text"
                  value={newDocument}
                  onChange={(e) => setNewDocument(e.target.value)}
                  placeholder="Nama file (contoh: Foto_Kegiatan.jpg)"
                  className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-red-600"
                />
              </div>
            </div>
          </div>
        )}
      </FormModal>

      {/* Validate Modal */}
      <FormModal
        open={validateModalOpen}
        onOpenChange={setValidateModalOpen}
        title="Validasi Logbook"
        submitLabel="Validasi Logbook"
        onSubmit={handleValidate}
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Apakah Anda yakin ingin memvalidasi logbook berikut?
          </p>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm font-medium text-gray-700">
              {selectedItem?.nama}
            </p>
            <p className="text-sm text-gray-600">
              {selectedItem?.judulKegiatan}
            </p>
          </div>
        </div>
      </FormModal>

      {/* Revision Modal */}
      <FormModal
        open={revisionModalOpen}
        onOpenChange={setRevisionModalOpen}
        title="Minta Revisi Logbook"
        submitLabel="Kirim Permintaan Revisi"
        submitVariant="destructive"
        onSubmit={handleRevision}
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Logbook dari
            </p>
            <p className="text-gray-900 font-medium">{selectedItem?.nama}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Alasan Revisi *
            </label>
            <textarea
              value={revisionReason}
              onChange={(e) => setRevisionReason(e.target.value)}
              placeholder="Masukkan alasan revisi..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={3}
            />
          </div>
        </div>
      </FormModal>
    </Layout>
  );
}
