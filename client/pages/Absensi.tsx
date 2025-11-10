import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Search, Plus, Eye, Clock, Check, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AbsensiData {
  id: string;
  nama: string;
  bidang: string;
  tanggal: string;
  waktuAbsen: string;
  status: "hadir" | "izin" | "sakit" | "terlambat";
  keterangan: string;
  isValidated: boolean;
  dokumenPendukung?: string;
}

const initialData: AbsensiData[] = [
  {
    id: "1",
    nama: "Budi Santoso",
    bidang: "Sapras",
    tanggal: "16/01/2025",
    waktuAbsen: "07:15",
    status: "hadir",
    keterangan: "-",
    isValidated: true,
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    bidang: "PGTK",
    tanggal: "16/01/2025",
    waktuAbsen: "07:05",
    status: "hadir",
    keterangan: "-",
    isValidated: true,
  },
  {
    id: "3",
    nama: "Ahmad Hidayat",
    bidang: "Umum",
    tanggal: "16/01/2025",
    waktuAbsen: "07:32",
    status: "terlambat",
    keterangan: "Kemacetan di jalan",
    isValidated: false,
    dokumenPendukung: "Bukti_Kemacetan.jpg",
  },
  {
    id: "4",
    nama: "Rina Putri",
    bidang: "Kurikulum",
    tanggal: "16/01/2025",
    waktuAbsen: "-",
    status: "sakit",
    keterangan: "Sakit demam (sudah upload surat keterangan)",
    isValidated: false,
    dokumenPendukung: "Surat_Keterangan_Dokter.pdf",
  },
];

const statusColors = {
  hadir: { bg: "bg-green-100 text-green-700", badge: "bg-green-200" },
  izin: { bg: "bg-blue-100 text-blue-700", badge: "bg-blue-200" },
  sakit: { bg: "bg-yellow-100 text-yellow-700", badge: "bg-yellow-200" },
  terlambat: { bg: "bg-orange-100 text-orange-700", badge: "bg-orange-200" },
};

export default function Absensi() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [validateModalOpen, setValidateModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AbsensiData | null>(null);

  // Document upload state
  const [uploadedDocument, setUploadedDocument] = useState("");

  // Schedule form
  const [schedule, setSchedule] = useState({
    waktuBuka: "07:00",
    waktuTutup: "07:30",
    tanggalAktif: "16/01/2025",
  });

  const statusOptions = ["Hadir", "Izin", "Sakit", "Terlambat", "Semua"];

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
          item.bidang.toLowerCase().includes(term)) &&
        (status === "Semua" || item.status === status.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  const openDetailModal = (item: AbsensiData) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const openValidateModal = (item: AbsensiData) => {
    setSelectedItem(item);
    setUploadedDocument(item.dokumenPendukung || "");
    setValidateModalOpen(true);
  };

  const handleValidateAttendance = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              isValidated: true,
              dokumenPendukung: uploadedDocument || item.dokumenPendukung,
            }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? {
                ...item,
                isValidated: true,
                dokumenPendukung: uploadedDocument || item.dokumenPendukung,
              }
            : item,
        ),
      );
      toast.success(`✓ Absensi ${selectedItem.nama} berhasil divalidasi`);
      setValidateModalOpen(false);
    }
  };

  const handleSaveSchedule = () => {
    toast.success(
      `✓ Jadwal absensi berhasil diperbarui\nBuka: ${schedule.waktuBuka}\nTutup: ${schedule.waktuTutup}`,
    );
    setScheduleModalOpen(false);
  };

  const columns: Column<AbsensiData>[] = [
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
    },
    {
      key: "waktuAbsen",
      label: "Waktu Absen",
      render: (value) =>
        value === "-" ? <span className="text-gray-400">-</span> : value,
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <Badge
          className={statusColors[value as keyof typeof statusColors].badge}
        >
          {value === "hadir"
            ? "Hadir"
            : value === "izin"
              ? "Izin"
              : value === "sakit"
                ? "Sakit"
                : "Terlambat"}
        </Badge>
      ),
    },
    {
      key: "keterangan",
      label: "Keterangan",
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
          {(row.status !== "hadir" || !row.isValidated) && (
            <button
              onClick={() => openValidateModal(row)}
              className={`p-1.5 rounded-lg transition-colors ${
                row.isValidated
                  ? "text-gray-400 cursor-default"
                  : "text-green-600 hover:bg-green-50"
              }`}
              title={row.isValidated ? "Sudah divalidasi" : "Validasi absensi"}
              disabled={row.isValidated}
            >
              <Check className="w-4 h-4" />
            </button>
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
              Absensi Mahasiswa
            </h1>
            <p className="text-gray-600 mt-2">
              Kelola absensi mahasiswa dan lihat status kehadiran
            </p>
          </div>
          <Button
            onClick={() => setScheduleModalOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white gap-2"
          >
            <Clock className="w-4 h-4" />
            Atur Jadwal Absensi
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600">Waktu Buka</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {schedule.waktuBuka}
            </p>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600">Waktu Tutup</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {schedule.waktuTutup}
            </p>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <h3 className="text-sm font-medium text-gray-600">Tanggal Aktif</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {schedule.tanggalAktif}
            </p>
          </Card>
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
                  placeholder="Cari berdasarkan nama atau bidang..."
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
            Menampilkan {filteredData.length} data absensi
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Detail Modal */}
      <FormModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        title={`Detail Absensi: ${selectedItem?.nama}`}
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
              <p className="text-gray-600">Bidang</p>
              <p className="font-medium text-gray-900">{selectedItem.bidang}</p>
            </div>
            <div>
              <p className="text-gray-600">Tanggal</p>
              <p className="font-medium text-gray-900">
                {selectedItem.tanggal}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Waktu Absen</p>
              <p className="font-medium text-gray-900">
                {selectedItem.waktuAbsen}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Status</p>
              <Badge
                className={
                  statusColors[selectedItem.status as keyof typeof statusColors]
                    .badge
                }
              >
                {selectedItem.status === "hadir"
                  ? "Hadir"
                  : selectedItem.status === "izin"
                    ? "Izin"
                    : selectedItem.status === "sakit"
                      ? "Sakit"
                      : "Terlambat"}
              </Badge>
            </div>
            <div>
              <p className="text-gray-600">Keterangan</p>
              <p className="font-medium text-gray-900">
                {selectedItem.keterangan}
              </p>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-gray-600 mb-2">Status Validasi</p>
              <Badge
                className={
                  selectedItem.isValidated
                    ? "bg-green-200 text-green-700"
                    : "bg-yellow-200 text-yellow-700"
                }
              >
                {selectedItem.isValidated
                  ? "Sudah Divalidasi"
                  : "Belum Divalidasi"}
              </Badge>
            </div>
            {selectedItem.dokumenPendukung && (
              <div>
                <p className="text-gray-600">Dokumen Pendukung</p>
                <a
                  href="#"
                  className="font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <FileText className="w-4 h-4" />
                  {selectedItem.dokumenPendukung}
                </a>
              </div>
            )}
          </div>
        )}
      </FormModal>

      {/* Schedule Modal */}
      <FormModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
        title="Atur Jadwal Absensi"
        submitLabel="Simpan Jadwal"
        onSubmit={handleSaveSchedule}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Waktu Buka Absensi
            </label>
            <input
              type="time"
              value={schedule.waktuBuka}
              onChange={(e) =>
                setSchedule({ ...schedule, waktuBuka: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Waktu Tutup Absensi
            </label>
            <input
              type="time"
              value={schedule.waktuTutup}
              onChange={(e) =>
                setSchedule({ ...schedule, waktuTutup: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Tanggal Aktif Absensi
            </label>
            <input
              type="date"
              value={schedule.tanggalAktif.split("/").reverse().join("-")}
              onChange={(e) => {
                const parts = e.target.value.split("-");
                setSchedule({
                  ...schedule,
                  tanggalAktif: `${parts[2]}/${parts[1]}/${parts[0]}`,
                });
              }}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        </div>
      </FormModal>

      {/* Validation Modal */}
      <FormModal
        open={validateModalOpen}
        onOpenChange={setValidateModalOpen}
        title={`Validasi Absensi: ${selectedItem?.nama}`}
        submitLabel="Validasi"
        onSubmit={handleValidateAttendance}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700">
                Nama Mahasiswa
              </p>
              <p className="font-medium text-gray-900">{selectedItem.nama}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Status Absensi
              </p>
              <div className="p-3 bg-gray-50 rounded-lg">
                <Badge
                  className={
                    statusColors[
                      selectedItem.status as keyof typeof statusColors
                    ].badge
                  }
                >
                  {selectedItem.status === "hadir"
                    ? "Hadir"
                    : selectedItem.status === "izin"
                      ? "Izin"
                      : selectedItem.status === "sakit"
                        ? "Sakit"
                        : "Terlambat"}
                </Badge>
              </div>
            </div>

            {(selectedItem.status === "sakit" ||
              selectedItem.status === "izin" ||
              selectedItem.status === "terlambat") && (
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Dokumen Pendukung
                </label>
                <input
                  type="text"
                  value={uploadedDocument}
                  onChange={(e) => setUploadedDocument(e.target.value)}
                  placeholder="Nama file dokumen (contoh: Surat_Keterangan.pdf)"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600 mb-2"
                />
                <p className="text-xs text-gray-500">
                  Unggah dokumen pendukung untuk{" "}
                  {selectedItem.status === "sakit"
                    ? "sakit"
                    : selectedItem.status === "izin"
                      ? "izin"
                      : "keterlambatan"}
                </p>
                {selectedItem.dokumenPendukung && (
                  <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm">
                    <p className="text-green-700">
                      ✓ Dokumen saat ini: {selectedItem.dokumenPendukung}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Keterangan
              </p>
              <p className="text-sm text-gray-600">{selectedItem.keterangan}</p>
            </div>
          </div>
        )}
      </FormModal>
    </Layout>
  );
}
